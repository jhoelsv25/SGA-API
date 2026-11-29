import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { esViolacionUnica } from "../marcaciones/utils/marcacion-reglas.util";
import { VariablesSistemaService } from "../variables-sistema/variables-sistema.service";
import { CREDENCIAL_MESSAGES } from "./constants";
import type { AsignarClaveMarcadoDto, ClaveMarcadoDto, GeneracionClavesResponseDto } from "./dto";
import { ClavesMarcadoRepository, CredencialesRepository } from "./repositories";
import {
  VARIABLES_CLAVE_MARCADO,
  generarCodigos,
  generarVerificacion,
  hashVerificacion,
  normalizarVerificacion,
} from "./utils/clave-marcado.util";

/** RF-007 V9: el sistema genera el código de marcado del personal; Soporte TI puede cambiarlo. */
@Injectable()
export class ClavesMarcadoService {
  constructor(
    private readonly repository: ClavesMarcadoRepository,
    private readonly credencialesRepository: CredencialesRepository,
    private readonly variablesService: VariablesSistemaService,
    private readonly auditService: AuditService,
  ) {}

  /** Genera la clave de quienes no la tienen. La verificación se muestra solo en esta respuesta. */
  async generarFaltantes(actorId: string, ip?: string): Promise<GeneracionClavesResponseDto> {
    const [pendientes, sinCarne, usados, longitudes] = await Promise.all([
      this.repository.personalSinClave(),
      this.repository.contarPersonalSinCarne(),
      this.repository.codigosUsados(),
      this.longitudes(),
    ]);
    if (pendientes.length === 0) return { generadas: [], sinCarne };

    const codigos = generarCodigos(longitudes.codigo, pendientes.length, usados);
    if (!codigos) throw new BadRequestException(CREDENCIAL_MESSAGES.SIN_CODIGOS_LIBRES);
    const generadas = pendientes.map((persona, i) => ({
      ...persona,
      codigo: codigos[i],
      verificacion: generarVerificacion(longitudes.verificacion),
    }));
    await this.sinRepetir(() =>
      this.repository.insertar(
        generadas.map((g) => ({
          personaId: g.personaId,
          codigo: g.codigo,
          verificacionHash: hashVerificacion(g.personaId, g.verificacion),
          longitudVerificacion: g.verificacion.length,
          asignadaPorId: actorId,
        })),
      ),
    );
    await this.auditService.log({
      usuarioId: actorId,
      accion: "crear",
      tabla: "claves_marcado",
      valorNuevo: { generadas: generadas.length, personas: generadas.map((g) => g.personaId) },
      direccionIp: ip,
    });
    return { generadas, sinCarne };
  }

  /** Cambia o restablece la clave de una persona; lo que no se indique, lo decide el sistema. */
  async asignar(
    personaId: string,
    dto: AsignarClaveMarcadoDto,
    actorId: string,
    ip?: string,
  ): Promise<ClaveMarcadoDto> {
    if (!(await this.repository.esPersonal(personaId))) {
      throw new BadRequestException(CREDENCIAL_MESSAGES.CLAVE_SOLO_PERSONAL);
    }
    const credencial = await this.credencialesRepository.findActivaByPersonaId(personaId);
    if (!credencial) throw new NotFoundException(CREDENCIAL_MESSAGES.CREDENCIAL_NOT_FOUND);

    const longitudes = await this.longitudes();
    if (dto.codigo && dto.codigo.length !== longitudes.codigo) {
      throw new BadRequestException(
        `El código debe tener ${longitudes.codigo} cifras, como indica la configuración.`,
      );
    }
    const verificacion = normalizarVerificacion(
      dto.verificacion ?? generarVerificacion(longitudes.verificacion),
    );
    if (verificacion.length !== longitudes.verificacion) {
      throw new BadRequestException(
        `La verificación debe tener ${longitudes.verificacion} ${longitudes.verificacion === 1 ? "carácter" : "caracteres"}, como indica la configuración.`,
      );
    }

    const actual = await this.repository.codigoDePersona(personaId);
    const codigo = dto.codigo ?? actual ?? (await this.codigoLibre(longitudes.codigo));
    const usados = await this.repository.codigosUsados();
    if (codigo !== actual && usados.has(codigo)) {
      throw new ConflictException(CREDENCIAL_MESSAGES.CODIGO_EN_USO);
    }

    await this.sinRepetir(() =>
      this.repository.guardar({
        personaId,
        codigo,
        verificacionHash: hashVerificacion(personaId, verificacion),
        longitudVerificacion: verificacion.length,
        asignadaPorId: actorId,
      }),
    );
    // Una clave nueva no debe nacer bloqueada por los intentos hechos con la anterior.
    await this.credencialesRepository.desbloquear(credencial.id);
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: "claves_marcado",
      registroId: personaId,
      valorAnterior: actual ? { codigo: actual } : undefined,
      valorNuevo: { codigo, verificacion: "cambiada" },
      direccionIp: ip,
    });
    return { codigo, verificacion };
  }

  private async codigoLibre(longitud: number): Promise<string> {
    const codigos = generarCodigos(longitud, 1, await this.repository.codigosUsados());
    if (!codigos) throw new BadRequestException(CREDENCIAL_MESSAGES.SIN_CODIGOS_LIBRES);
    return codigos[0];
  }

  private async longitudes(): Promise<{ codigo: number; verificacion: number }> {
    const leer = async ({
      codigo,
      porDefecto,
      minimo,
      maximo,
    }: {
      codigo: string;
      porDefecto: number;
      minimo: number;
      maximo: number;
    }) => {
      const valor = Number(await this.variablesService.getValor(codigo, String(porDefecto)));
      return Number.isInteger(valor) && valor >= minimo && valor <= maximo ? valor : porDefecto;
    };
    const [codigo, verificacion] = await Promise.all([
      leer(VARIABLES_CLAVE_MARCADO.LONGITUD_CODIGO),
      leer(VARIABLES_CLAVE_MARCADO.LONGITUD_VERIFICACION),
    ]);
    return { codigo, verificacion };
  }

  /** Dos asignaciones a la vez pueden elegir el mismo código; la base lo impide. */
  private async sinRepetir(guardar: () => Promise<void>): Promise<void> {
    try {
      await guardar();
    } catch (error) {
      if (esViolacionUnica(error)) {
        throw new ConflictException(CREDENCIAL_MESSAGES.CODIGO_EN_USO);
      }
      throw error;
    }
  }
}
