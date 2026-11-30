import { Inject, Injectable } from "@nestjs/common";
import { and, count, desc, eq, gt, ne, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import { equiposAutorizados, solicitudesKiosko } from "../../../core/database/schema";
import { ESTADO_SOLICITUD_KIOSKO, EstadoSolicitudKiosko } from "../constants";
import { SolicitudKioskoResponseDto } from "../dto";

export type SolicitudKiosko = typeof solicitudesKiosko.$inferSelect;

@Injectable()
export class SolicitudesKioskoRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async findAll(): Promise<SolicitudKioskoResponseDto[]> {
    const filas = await this.db
      .select({
        id: solicitudesKiosko.id,
        codigo: solicitudesKiosko.codigo,
        // Número visible del equipo: orden de llegada. Las solicitudes no se borran.
        numero:
          sql<number>`row_number() OVER (ORDER BY ${solicitudesKiosko.solicitadoEn}, ${solicitudesKiosko.id})`.mapWith(
            Number,
          ),
        estado: solicitudesKiosko.estado,
        equipoId: solicitudesKiosko.equipoId,
        equipoNombre: equiposAutorizados.nombre,
        nombre: solicitudesKiosko.nombre,
        ubicacion: equiposAutorizados.ubicacion,
        proposito: equiposAutorizados.proposito,
        usuariosPermitidos: equiposAutorizados.usuariosPermitidos,
        ultimoAcceso: equiposAutorizados.ultimoAcceso,
        vigente: sql<boolean>`COALESCE(${solicitudesKiosko.estado} = ${ESTADO_SOLICITUD_KIOSKO.APROBADA}
          AND ${equiposAutorizados.autorizado} AND ${equiposAutorizados.activo}
          AND ${equiposAutorizados.tokenAutorizacion} = ${solicitudesKiosko.secretoHash}, false)`,
        solicitadoEn: solicitudesKiosko.solicitadoEn,
        ultimaConsultaEn: solicitudesKiosko.ultimaConsultaEn,
        resueltoEn: solicitudesKiosko.resueltoEn,
      })
      .from(solicitudesKiosko)
      .leftJoin(equiposAutorizados, eq(equiposAutorizados.id, solicitudesKiosko.equipoId))
      .orderBy(solicitudesKiosko.estado, desc(solicitudesKiosko.solicitadoEn));
    return filas.map((f) => ({ ...f, estado: f.estado as EstadoSolicitudKiosko }));
  }

  async findById(id: string): Promise<SolicitudKiosko | null> {
    const [fila] = await this.db
      .select()
      .from(solicitudesKiosko)
      .where(eq(solicitudesKiosko.id, id))
      .limit(1);
    return fila ?? null;
  }

  async findBySecretoHash(secretoHash: string): Promise<SolicitudKiosko | null> {
    const [fila] = await this.db
      .select()
      .from(solicitudesKiosko)
      .where(eq(solicitudesKiosko.secretoHash, secretoHash))
      .limit(1);
    return fila ?? null;
  }

  /** Posición de la solicitud por orden de llegada («Kiosko 1», «Kiosko 2»…). */
  async numeroDe(secretoHash: string): Promise<number> {
    const [fila] = await this.db
      .select({ total: count() })
      .from(solicitudesKiosko)
      .where(
        sql`(solicitado_en, id) <= (SELECT solicitado_en, id FROM solicitudes_kiosko WHERE secreto_hash = ${secretoHash})`,
      );
    return Number(fila?.total ?? 0);
  }

  /** Pendientes de equipos que consultaron en las últimas 24 horas. */
  async contarPendientesActivas(): Promise<number> {
    const [fila] = await this.db
      .select({ total: count() })
      .from(solicitudesKiosko)
      .where(
        and(
          eq(solicitudesKiosko.estado, ESTADO_SOLICITUD_KIOSKO.PENDIENTE),
          gt(solicitudesKiosko.ultimaConsultaEn, sql`now() - interval '24 hours'`),
        ),
      );
    return Number(fila?.total ?? 0);
  }

  async crear(codigo: string, secretoHash: string): Promise<void> {
    // Dos pestañas pueden registrar a la vez el mismo secreto
    await this.db
      .insert(solicitudesKiosko)
      .values({ codigo, secretoHash })
      .onConflictDoNothing({ target: solicitudesKiosko.secretoHash });
  }

  async registrarConsulta(id: string): Promise<void> {
    await this.db
      .update(solicitudesKiosko)
      .set({ ultimaConsultaEn: sql`now()` })
      .where(eq(solicitudesKiosko.id, id));
  }

  async reabrir(id: string): Promise<void> {
    await this.db
      .update(solicitudesKiosko)
      .set({
        estado: ESTADO_SOLICITUD_KIOSKO.PENDIENTE,
        equipoId: null,
        resueltoEn: null,
        resueltoPor: null,
        ultimaConsultaEn: sql`now()`,
      })
      .where(eq(solicitudesKiosko.id, id));
  }

  async existeNombre(nombre: string, exceptoId: string): Promise<boolean> {
    const [otra] = await this.db
      .select({ id: solicitudesKiosko.id })
      .from(solicitudesKiosko)
      .where(
        and(
          sql`lower(${solicitudesKiosko.nombre}) = lower(${nombre})`,
          ne(solicitudesKiosko.id, exceptoId),
        ),
      )
      .limit(1);
    return Boolean(otra);
  }

  async renombrar(id: string, nombre: string): Promise<void> {
    await this.db.update(solicitudesKiosko).set({ nombre }).where(eq(solicitudesKiosko.id, id));
  }

  async resolver(
    id: string,
    estado: EstadoSolicitudKiosko,
    resueltoPor: string,
    equipoId: string | null,
  ): Promise<void> {
    await this.db
      .update(solicitudesKiosko)
      .set({ estado, resueltoPor, equipoId, resueltoEn: sql`now()` })
      .where(eq(solicitudesKiosko.id, id));
  }
}
