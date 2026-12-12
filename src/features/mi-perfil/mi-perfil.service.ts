import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { VariablesSistemaService } from "../variables-sistema/variables-sistema.service";
import {
  CAMPOS_EDITABLES_INICIALES,
  LARGO_CAMPOS,
  MENSAJES_PERFIL,
  VARIABLES_PERFIL,
  type SeccionPerfil,
} from "./mi-perfil.constants";
import { MiPerfilRepository } from "./mi-perfil.repository";

const SECCIONES = Object.keys(VARIABLES_PERFIL) as SeccionPerfil[];
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type CambiosPerfil = Partial<Record<SeccionPerfil, Record<string, unknown>>>;

/**
 * «Mi perfil»: cada persona ve sus datos y actualiza solo los campos que las variables
 * `perfil.campos_editables_*` abren para su tipo de ficha.
 */
@Injectable()
export class MiPerfilService {
  constructor(
    private readonly repository: MiPerfilRepository,
    private readonly variables: VariablesSistemaService,
    private readonly auditService: AuditService,
  ) {}

  private async camposEditables(): Promise<Record<SeccionPerfil, string[]>> {
    const listas = await Promise.all(
      SECCIONES.map(async (s) =>
        (await this.variables.getValor(VARIABLES_PERFIL[s], CAMPOS_EDITABLES_INICIALES[s]))
          .split(",")
          .map((c) => c.trim())
          .filter((c) => c in LARGO_CAMPOS[s]),
      ),
    );
    return Object.fromEntries(SECCIONES.map((s, i) => [s, listas[i]])) as Record<
      SeccionPerfil,
      string[]
    >;
  }

  async obtener(usuario: AuthenticatedUser) {
    if (!usuario.personaId) throw new NotFoundException(MENSAJES_PERFIL.SIN_PERSONA);
    const [persona, docente, estudiante, apoderado, cuenta, editable] = await Promise.all([
      this.repository.persona(usuario.personaId),
      this.repository.docente(usuario.personaId),
      this.repository.estudiante(usuario.personaId),
      this.repository.apoderado(usuario.personaId),
      this.repository.cuenta(usuario.id),
      this.camposEditables(),
    ]);
    if (!persona) throw new NotFoundException(MENSAJES_PERFIL.SIN_PERSONA);
    return {
      persona,
      fichas: { docente, estudiante, apoderado },
      cuenta: cuenta && { ...cuenta, rol: usuario.role },
      editable,
    };
  }

  async actualizar(usuario: AuthenticatedUser, cambios: CambiosPerfil, ip?: string) {
    if (usuario.impersonatedBy) throw new ForbiddenException(MENSAJES_PERFIL.SIMULACION);
    const actual = await this.obtener(usuario);
    const editable = actual.editable;
    const anterior: Record<string, unknown> = {};
    const nuevo: Record<string, unknown> = {};

    for (const seccion of SECCIONES) {
      const pedidos = cambios[seccion];
      if (!pedidos || Object.keys(pedidos).length === 0) continue;
      if (seccion !== "persona" && !actual.fichas[seccion]) {
        throw new BadRequestException(MENSAJES_PERFIL.SIN_FICHA);
      }
      const validos: Record<string, string | null> = {};
      for (const [campo, crudo] of Object.entries(pedidos)) {
        if (!editable[seccion].includes(campo)) {
          throw new BadRequestException(MENSAJES_PERFIL.CAMPO_NO_EDITABLE(campo));
        }
        if (crudo !== null && typeof crudo !== "string") {
          throw new BadRequestException(MENSAJES_PERFIL.CAMPO_NO_EDITABLE(campo));
        }
        const valor = crudo === null ? null : crudo.trim() || null;
        const largo = LARGO_CAMPOS[seccion][campo];
        if (valor && valor.length > largo) {
          throw new BadRequestException(MENSAJES_PERFIL.CAMPO_LARGO(campo, largo));
        }
        if (seccion === "persona" && campo === "correo" && valor) {
          if (!CORREO.test(valor)) throw new BadRequestException(MENSAJES_PERFIL.CORREO_INVALIDO);
          if (await this.repository.correoDeOtra(valor, usuario.personaId)) {
            throw new ConflictException(MENSAJES_PERFIL.CORREO_DUPLICADO);
          }
        }
        const previo =
          seccion === "persona"
            ? (actual.persona as Record<string, unknown>)[campo]
            : ((actual.fichas[seccion] ?? {}) as Record<string, unknown>)[campo];
        if ((previo ?? null) !== valor) {
          validos[campo] = valor;
          anterior[`${seccion}.${campo}`] = previo ?? null;
          nuevo[`${seccion}.${campo}`] = valor;
        }
      }
      if (Object.keys(validos).length > 0) {
        await this.repository.actualizar(seccion, usuario.personaId, validos);
      }
    }
    if (Object.keys(nuevo).length > 0) {
      await this.auditService.log({
        usuarioId: usuario.id,
        accion: "actualizar",
        tabla: "personas",
        registroId: usuario.personaId,
        valorAnterior: anterior,
        valorNuevo: { ...nuevo, origen: "mi_perfil" },
        direccionIp: ip,
      });
    }
    return { mensaje: MENSAJES_PERFIL.GUARDADO, perfil: await this.obtener(usuario) };
  }
}
