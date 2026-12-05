import { BadRequestException, Injectable } from "@nestjs/common";
import { AuditService } from "../../../common/services/audit.service";
import type {
  DescartarMarcasDto,
  DescartarMarcasResponseDto,
  ListarMarcasRechazadasQueryDto,
  MarcasRechazadasPaginadasResponseDto,
  MarcasRechazadasRangoQueryDto,
  ReprocesarMarcasDto,
  ReprocesarMarcasResponseDto,
  ResumenMarcasRechazadasResponseDto,
} from "../dto";
import { MarcacionesBiometricasRepository } from "../repositories/marcaciones-biometricas.repository";
import { fechaEnColegio } from "../utils/marcacion-reglas.util";
import { MarcacionesBiometricasService } from "./marcaciones-biometricas.service";

const TABLA = "marcaciones_biometricas";
const DIA_MS = 86_400_000;
const LIMITE_POR_DEFECTO = 25;

/** Marcas del reloj que no se pudieron convertir en asistencia: verlas, reprocesarlas y descartar las de prueba. */
@Injectable()
export class MarcasRechazadasService {
  constructor(
    private readonly crudas: MarcacionesBiometricasRepository,
    private readonly procesador: MarcacionesBiometricasService,
    private readonly auditService: AuditService,
  ) {}

  /** Por defecto, los últimos 7 días (hoy y los 6 anteriores), en la hora del colegio. */
  private rango(q: MarcasRechazadasRangoQueryDto): { desde: string; hasta: string } {
    const hasta = q.hasta ?? fechaEnColegio();
    const desde = q.desde ?? fechaEnColegio(Date.now() - 6 * DIA_MS);
    if (desde > hasta) {
      throw new BadRequestException("La fecha «desde» no puede ser posterior a «hasta».");
    }
    return { desde, hasta };
  }

  async listar(q: ListarMarcasRechazadasQueryDto): Promise<MarcasRechazadasPaginadasResponseDto> {
    const pagina = q.pagina ?? 1;
    const limite = q.limite ?? LIMITE_POR_DEFECTO;
    const { datos, total } = await this.crudas.listarRechazadas(
      { ...this.rango(q), motivo: q.motivo?.trim(), codigo: q.codigo?.trim() },
      pagina,
      limite,
    );
    return { datos, total, pagina, limite, totalPaginas: Math.max(1, Math.ceil(total / limite)) };
  }

  async resumen(q: MarcasRechazadasRangoQueryDto): Promise<ResumenMarcasRechazadasResponseDto> {
    const rango = this.rango(q);
    const { porMotivo, porCodigo } = await this.crudas.resumenRechazadas(rango);
    return {
      ...rango,
      total: porMotivo.reduce((suma, m) => suma + m.total, 0),
      porMotivo,
      porCodigo,
    };
  }

  /** Para usarlo tras asignar el código a una persona. Idempotente: sin marcas «sin persona» no reabre nada. */
  async reprocesar(
    dto: ReprocesarMarcasDto,
    actorId: string,
    ip?: string,
  ): Promise<ReprocesarMarcasResponseDto> {
    const codigoUsuario = dto.codigoUsuario.trim();
    const relojSerie = dto.relojSerie?.trim() || undefined;
    const reabiertas = await this.crudas.reabrirSinPersona(codigoUsuario, relojSerie);
    const resumen = await this.procesador.procesarPendientes();
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: TABLA,
      valorNuevo: {
        accion: "reprocesar",
        codigoUsuario,
        relojSerie: relojSerie ?? null,
        reabiertas,
      },
      direccionIp: ip,
    });
    return { reabiertas, ...resumen };
  }

  async descartar(
    dto: DescartarMarcasDto,
    actorId: string,
    ip?: string,
  ): Promise<DescartarMarcasResponseDto> {
    const ids = await this.crudas.descartar([...new Set(dto.ids)]);
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: TABLA,
      valorNuevo: { accion: "descartar", motivo: dto.motivo.trim(), ids },
      direccionIp: ip,
    });
    return { descartadas: ids.length };
  }
}
