import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, inArray, isNull, sql, type SQL } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import {
  personas,
  roles,
  solicitudesAcceso,
  usuarioRoles,
  usuarios,
} from "../../../core/database/schema";
import {
  ROLES_APROBADORES_ACCESO,
  type EstadoSolicitudAcceso,
  type TipoSolicitudAcceso,
} from "../constants";
import type { CrearSolicitudAccesoInput, SolicitudAccesoFila } from "../interfaces";

const nombrePersonaSql = sql<string>`TRIM(${personas.apellidoPaterno} || CASE WHEN NULLIF(BTRIM(COALESCE(${personas.apellidoMaterno}, '')), '') IS NULL THEN '' ELSE ' ' || BTRIM(${personas.apellidoMaterno}) END || ', ' || ${personas.nombres})`;

@Injectable()
export class SolicitudesAccesoRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  private consultaBase() {
    const atendidoPorNombreSql = sql<string | null>`(
      SELECT TRIM(p2.apellido_paterno || CASE WHEN NULLIF(BTRIM(COALESCE(p2.apellido_materno, '')), '') IS NULL THEN '' ELSE ' ' || BTRIM(p2.apellido_materno) END || ', ' || p2.nombres)
      FROM usuarios u2
      JOIN personas p2 ON p2.id = u2.persona_id
      WHERE u2.id = ${solicitudesAcceso.atendidoPorId}
      LIMIT 1
    )`;

    return this.db
      .select({
        id: solicitudesAcceso.id,
        tipo: solicitudesAcceso.tipo,
        personaId: solicitudesAcceso.personaId,
        usuarioId: solicitudesAcceso.usuarioId,
        nombreCompleto: nombrePersonaSql,
        documento: personas.numeroDocumento,
        nombreUsuario: usuarios.nombreUsuario,
        estado: solicitudesAcceso.estado,
        detalle: solicitudesAcceso.detalle,
        observacion: solicitudesAcceso.observacion,
        atendidoPorId: solicitudesAcceso.atendidoPorId,
        atendidoPorNombre: atendidoPorNombreSql,
        atendidoEn: sql<string | null>`${solicitudesAcceso.atendidoEn}::text`,
        creadoEn: sql<string>`${solicitudesAcceso.creadoEn}::text`,
      })
      .from(solicitudesAcceso)
      .innerJoin(personas, eq(personas.id, solicitudesAcceso.personaId))
      .leftJoin(usuarios, eq(usuarios.id, solicitudesAcceso.usuarioId));
  }

  async findById(id: string): Promise<SolicitudAccesoFila | null> {
    const [fila] = await this.consultaBase().where(eq(solicitudesAcceso.id, id)).limit(1);
    return fila ? (fila as SolicitudAccesoFila) : null;
  }

  async findPendiente(
    personaId: string,
    tipo: TipoSolicitudAcceso,
  ): Promise<SolicitudAccesoFila | null> {
    const [fila] = await this.consultaBase()
      .where(
        and(
          eq(solicitudesAcceso.personaId, personaId),
          eq(solicitudesAcceso.tipo, tipo),
          eq(solicitudesAcceso.estado, "pendiente"),
        ),
      )
      .limit(1);
    return fila ? (fila as SolicitudAccesoFila) : null;
  }

  async crear(datos: CrearSolicitudAccesoInput): Promise<SolicitudAccesoFila> {
    const [creada] = await this.db
      .insert(solicitudesAcceso)
      .values({
        tipo: datos.tipo,
        personaId: datos.personaId,
        usuarioId: datos.usuarioId,
        estado: "pendiente",
        detalle: datos.detalle ?? null,
      })
      .returning({ id: solicitudesAcceso.id });

    const fila = await this.findById(creada.id);
    if (!fila) throw new Error("Error al recuperar la solicitud de acceso creada.");
    return fila;
  }

  async listar(filtro: {
    estado?: EstadoSolicitudAcceso;
    tipo?: TipoSolicitudAcceso;
  }): Promise<SolicitudAccesoFila[]> {
    const condiciones: SQL[] = [];
    if (filtro.estado) condiciones.push(eq(solicitudesAcceso.estado, filtro.estado));
    if (filtro.tipo) condiciones.push(eq(solicitudesAcceso.tipo, filtro.tipo));

    const filas = await this.consultaBase()
      .where(condiciones.length > 0 ? and(...condiciones) : undefined)
      .orderBy(
        sql`CASE WHEN ${solicitudesAcceso.estado} = 'pendiente' THEN 0 ELSE 1 END ASC`,
        desc(solicitudesAcceso.creadoEn),
      );

    return filas as SolicitudAccesoFila[];
  }

  async resolver(
    id: string,
    datos: {
      estado: "atendida" | "rechazada";
      observacion?: string | null;
      atendidoPorId: string;
    },
  ): Promise<SolicitudAccesoFila> {
    await this.db
      .update(solicitudesAcceso)
      .set({
        estado: datos.estado,
        observacion: datos.observacion ?? null,
        atendidoPorId: datos.atendidoPorId,
        atendidoEn: sql`CURRENT_TIMESTAMP`,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(solicitudesAcceso.id, id));

    const fila = await this.findById(id);
    if (!fila) throw new Error("Solicitud de acceso no encontrada tras actualización.");
    return fila;
  }

  async usuariosAprobadores(): Promise<string[]> {
    const filas = await this.db
      .selectDistinct({ usuarioId: usuarios.id })
      .from(usuarioRoles)
      .innerJoin(roles, eq(roles.id, usuarioRoles.rolId))
      .innerJoin(usuarios, eq(usuarios.id, usuarioRoles.usuarioId))
      .where(
        and(
          inArray(roles.nombre, [...ROLES_APROBADORES_ACCESO]),
          eq(usuarioRoles.vigente, true),
          eq(usuarios.estado, "activo"),
          isNull(usuarios.eliminadoEn),
        ),
      );
    return filas.map((f) => f.usuarioId);
  }
}
