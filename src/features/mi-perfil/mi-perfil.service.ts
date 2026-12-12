import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { tienePermiso } from "../../common/permisos";
import { PermisosService } from "../../common/permisos/permisos.service";
import { AuditService } from "../../common/services/audit.service";
import { TIPOS_DOCUMENTO } from "../personas/constants";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { VariablesSistemaService } from "../variables-sistema/variables-sistema.service";
import {
  CAMPOS_EDITABLES_INICIALES,
  CRITICOS_OBLIGATORIOS,
  LARGO_CAMPOS,
  LARGO_CRITICOS,
  MENSAJES_PERFIL,
  PERMISO_DATOS_CRITICOS,
  VARIABLES_PERFIL,
  type SeccionPerfil,
} from "./mi-perfil.constants";
import { MiPerfilRepository } from "./mi-perfil.repository";

const SECCIONES = Object.keys(VARIABLES_PERFIL) as SeccionPerfil[];
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type CambiosPerfil = Partial<Record<SeccionPerfil, Record<string, unknown>>> & {
  /** Motivo obligatorio cuando se corrigen datos críticos. */
  motivo?: string;
};

const FECHA = /^\d{4}-\d{2}-\d{2}$/;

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
    private readonly permisos: PermisosService,
  ) {}

  /** Corregir los datos críticos propios lo decide la variable `permiso.perfil.datos_criticos`. */
  private async puedeCriticos(usuario: AuthenticatedUser): Promise<boolean> {
    await this.permisos.refrescarSiVence();
    return tienePermiso(PERMISO_DATOS_CRITICOS, usuario.role);
  }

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
    const criticos = !usuario.impersonatedBy && (await this.puedeCriticos(usuario));
    return {
      persona,
      fichas: { docente, estudiante, apoderado },
      cuenta: cuenta && { ...cuenta, rol: usuario.role },
      editable,
      criticos: { editables: criticos, campos: Object.keys(LARGO_CRITICOS) },
    };
  }

  async actualizar(usuario: AuthenticatedUser, cambios: CambiosPerfil, ip?: string) {
    if (usuario.impersonatedBy) throw new ForbiddenException(MENSAJES_PERFIL.SIMULACION);
    const actual = await this.obtener(usuario);
    const editable = actual.editable;
    const anterior: Record<string, unknown> = {};
    const nuevo: Record<string, unknown> = {};
    const criticos = await this.validarCriticos(usuario, actual.persona, cambios);

    for (const seccion of SECCIONES) {
      const pedidos = cambios[seccion];
      if (!pedidos || Object.keys(pedidos).length === 0) continue;
      if (seccion !== "persona" && !actual.fichas[seccion]) {
        throw new BadRequestException(MENSAJES_PERFIL.SIN_FICHA);
      }
      const validos: Record<string, string | null> = {};
      for (const [campo, crudo] of Object.entries(pedidos)) {
        if (seccion === "persona" && campo in LARGO_CRITICOS) continue;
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
      if (seccion === "persona") Object.assign(validos, criticos.nuevo);
      if (Object.keys(validos).length > 0) {
        await this.repository.actualizar(seccion, usuario.personaId, validos);
      }
    }
    if (Object.keys(criticos.nuevo).length > 0) {
      // Misma forma que la corrección desde Personas (RF-007): la lee el historial crítico
      await this.auditService.log({
        usuarioId: usuario.id,
        accion: "actualizar",
        tabla: "personas",
        registroId: usuario.personaId,
        valorAnterior: criticos.anterior,
        valorNuevo: {
          ...criticos.nuevo,
          motivo: criticos.motivo,
          origen: "mi_perfil_datos_criticos",
        },
        direccionIp: ip,
      });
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

  /** Valida los datos críticos pedidos: permiso, motivo, formato y documento sin duplicar. */
  private async validarCriticos(
    usuario: AuthenticatedUser,
    persona: Record<string, unknown>,
    cambios: CambiosPerfil,
  ): Promise<{
    anterior: Record<string, unknown>;
    nuevo: Record<string, string | null>;
    motivo: string;
  }> {
    const anterior: Record<string, unknown> = {};
    const nuevo: Record<string, string | null> = {};
    for (const [campo, crudo] of Object.entries(cambios.persona ?? {})) {
      if (!(campo in LARGO_CRITICOS)) continue;
      if (crudo !== null && typeof crudo !== "string") {
        throw new BadRequestException(MENSAJES_PERFIL.CRITICO_INVALIDO(campo));
      }
      const valor = crudo === null ? null : crudo.trim() || null;
      if ((persona[campo] ?? null) === valor) continue;
      anterior[campo] = persona[campo] ?? null;
      nuevo[campo] = valor;
    }
    if (Object.keys(nuevo).length === 0) return { anterior, nuevo, motivo: "" };
    if (usuario.impersonatedBy || !(await this.puedeCriticos(usuario))) {
      throw new ForbiddenException(MENSAJES_PERFIL.CRITICO_SIN_PERMISO);
    }
    const motivo = cambios.motivo?.trim() ?? "";
    if (motivo.length < 5) throw new BadRequestException(MENSAJES_PERFIL.CRITICO_MOTIVO);

    const final = { ...persona, ...nuevo } as Record<string, string | null>;
    for (const campo of CRITICOS_OBLIGATORIOS) {
      if (!final[campo]) throw new BadRequestException(MENSAJES_PERFIL.CRITICO_OBLIGATORIO(campo));
    }
    for (const [campo, valor] of Object.entries(nuevo)) {
      if (valor && valor.length > LARGO_CRITICOS[campo]) {
        throw new BadRequestException(MENSAJES_PERFIL.CAMPO_LARGO(campo, LARGO_CRITICOS[campo]));
      }
    }
    const tipo = final.tipoDocumento ?? "";
    if (!(TIPOS_DOCUMENTO as readonly string[]).includes(tipo)) {
      throw new BadRequestException(MENSAJES_PERFIL.CRITICO_INVALIDO("tipoDocumento"));
    }
    if (tipo === "dni" && !/^\d{8}$/.test(final.numeroDocumento ?? "")) {
      throw new BadRequestException(MENSAJES_PERFIL.CRITICO_INVALIDO("numeroDocumento"));
    }
    if (!["M", "F"].includes(final.sexo ?? "")) {
      throw new BadRequestException(MENSAJES_PERFIL.CRITICO_INVALIDO("sexo"));
    }
    const nacimiento = final.fechaNacimiento;
    if (
      nacimiento &&
      (!FECHA.test(nacimiento) || nacimiento > new Date().toISOString().slice(0, 10))
    ) {
      throw new BadRequestException(MENSAJES_PERFIL.CRITICO_INVALIDO("fechaNacimiento"));
    }
    if (
      ("tipoDocumento" in nuevo || "numeroDocumento" in nuevo) &&
      (await this.repository.documentoDeOtra(tipo, final.numeroDocumento ?? "", usuario.personaId))
    ) {
      throw new ConflictException(MENSAJES_PERFIL.DOCUMENTO_DUPLICADO);
    }
    return { anterior, nuevo, motivo };
  }
}
