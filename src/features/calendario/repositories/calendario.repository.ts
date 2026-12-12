import { Inject, Injectable } from "@nestjs/common";
import { and, asc, eq, gte, inArray, isNotNull, isNull, lte, ne, or, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import {
  calendarioEventos,
  horarios,
  materiales,
  notificaciones,
  secciones,
  sesionesClase,
  tareas,
} from "../../../core/database/schema";
import {
  EventoPersistido,
  GuardarEventoData,
  ICalendarioRepository,
  SesionesAfectadas,
} from "../interfaces";

type EventoRow = typeof calendarioEventos.$inferSelect;

@Injectable()
export class CalendarioRepository implements ICalendarioRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async listarEnRango(
    anioAcademicoId: string,
    desde: string,
    hasta: string,
  ): Promise<EventoPersistido[]> {
    const rows = await this.db
      .select()
      .from(calendarioEventos)
      .where(
        and(
          eq(calendarioEventos.anioAcademicoId, anioAcademicoId),
          isNull(calendarioEventos.dadoDeBajaEn),
          lte(calendarioEventos.fechaInicio, hasta),
          gte(calendarioEventos.fechaFin, desde),
        ),
      )
      .orderBy(asc(calendarioEventos.fechaInicio), asc(calendarioEventos.titulo));

    return rows.map((row) => this.map(row));
  }

  async findById(id: string): Promise<EventoPersistido | null> {
    const [row] = await this.db
      .select()
      .from(calendarioEventos)
      .where(and(eq(calendarioEventos.id, id), isNull(calendarioEventos.dadoDeBajaEn)))
      .limit(1);
    return row ? this.map(row) : null;
  }

  async create(data: GuardarEventoData): Promise<EventoPersistido> {
    const [row] = await this.db
      .insert(calendarioEventos)
      .values({
        anioAcademicoId: data.anioAcademicoId,
        titulo: data.titulo,
        descripcion: data.descripcion,
        tipo: data.tipo,
        fechaInicio: data.fechaInicio,
        fechaFin: data.fechaFin,
        suspendeClases: data.suspendeClases,
        personalLabora: data.personalLabora,
        creadoPorId: data.creadoPorId,
      })
      .returning();
    return this.map(row);
  }

  async update(
    id: string,
    data: Partial<Omit<GuardarEventoData, "creadoPorId" | "anioAcademicoId">>,
  ): Promise<EventoPersistido> {
    const [row] = await this.db
      .update(calendarioEventos)
      .set({
        ...(data.titulo !== undefined ? { titulo: data.titulo } : {}),
        ...(data.descripcion !== undefined ? { descripcion: data.descripcion } : {}),
        ...(data.tipo !== undefined ? { tipo: data.tipo } : {}),
        ...(data.fechaInicio !== undefined ? { fechaInicio: data.fechaInicio } : {}),
        ...(data.fechaFin !== undefined ? { fechaFin: data.fechaFin } : {}),
        ...(data.suspendeClases !== undefined ? { suspendeClases: data.suspendeClases } : {}),
        ...(data.personalLabora !== undefined ? { personalLabora: data.personalLabora } : {}),
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(calendarioEventos.id, id))
      .returning();
    return this.map(row);
  }

  /** Baja lógica: el evento deja de contar, pero queda en la base. */
  async remove(id: string, actorId: string | null, motivo: string | null): Promise<void> {
    await this.db
      .update(calendarioEventos)
      .set({
        dadoDeBajaEn: sql`CURRENT_TIMESTAMP`,
        dadoDeBajaPorId: actorId,
        motivoBaja: motivo,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(and(eq(calendarioEventos.id, id), isNull(calendarioEventos.dadoDeBajaEn)));
  }

  async eliminarSesionesPendientes(
    anioId: string,
    desde: string,
    hasta: string,
  ): Promise<SesionesAfectadas> {
    return this.db.transaction(async (tx) => {
      const horariosDelAnio = tx
        .select({ id: horarios.id })
        .from(horarios)
        .innerJoin(secciones, eq(secciones.id, horarios.seccionId))
        .where(eq(secciones.anioAcademicoId, anioId));
      const enRango = and(
        inArray(sesionesClase.horarioId, horariosDelAnio),
        gte(sesionesClase.fecha, desde),
        lte(sesionesClase.fecha, hasta),
      );

      const pendientes = await tx
        .select({ id: sesionesClase.id })
        .from(sesionesClase)
        .where(
          and(
            enRango,
            eq(sesionesClase.estado, "pendiente"),
            isNull(sesionesClase.firmadaInicioEn),
            isNull(sesionesClase.firmadaFinEn),
          ),
        )
        .for("update");

      const firmadas = await tx
        .select({ id: sesionesClase.id })
        .from(sesionesClase)
        .where(
          and(
            enRango,
            or(
              ne(sesionesClase.estado, "pendiente"),
              isNotNull(sesionesClase.firmadaInicioEn),
              isNotNull(sesionesClase.firmadaFinEn),
            ),
          ),
        );

      if (pendientes.length > 0) {
        const ids = pendientes.map((row) => row.id);
        await tx
          .update(notificaciones)
          .set({ sesionClaseId: null })
          .where(inArray(notificaciones.sesionClaseId, ids));
        await tx
          .update(materiales)
          .set({ sesionClaseId: null })
          .where(inArray(materiales.sesionClaseId, ids));
        await tx
          .update(tareas)
          .set({ sesionClaseId: null })
          .where(inArray(tareas.sesionClaseId, ids));
        await tx.delete(sesionesClase).where(inArray(sesionesClase.id, ids));
      }

      return { eliminadas: pendientes.length, firmadas: firmadas.length };
    });
  }

  /** Eventos que suspenden clases y tocan el rango: una sola consulta para todo un mes. */
  rangosSinClases(desde: string, hasta: string): Promise<{ inicio: string; fin: string }[]> {
    return this.db
      .select({ inicio: calendarioEventos.fechaInicio, fin: calendarioEventos.fechaFin })
      .from(calendarioEventos)
      .where(
        and(
          eq(calendarioEventos.suspendeClases, true),
          isNull(calendarioEventos.dadoDeBajaEn),
          lte(calendarioEventos.fechaInicio, hasta),
          gte(calendarioEventos.fechaFin, desde),
        ),
      );
  }

  /** Como `rangosSinClases`, pero solo los eventos en los que el personal tampoco trabaja. */
  rangosSinTrabajoPersonal(
    desde: string,
    hasta: string,
  ): Promise<{ inicio: string; fin: string }[]> {
    return this.db
      .select({ inicio: calendarioEventos.fechaInicio, fin: calendarioEventos.fechaFin })
      .from(calendarioEventos)
      .where(
        and(
          eq(calendarioEventos.suspendeClases, true),
          isNull(calendarioEventos.dadoDeBajaEn),
          or(eq(calendarioEventos.personalLabora, false), eq(calendarioEventos.tipo, "feriado")),
          lte(calendarioEventos.fechaInicio, hasta),
          gte(calendarioEventos.fechaFin, desde),
        ),
      );
  }

  async suspendeClasesEn(fecha: string): Promise<boolean> {
    const [row] = await this.db
      .select({ id: calendarioEventos.id })
      .from(calendarioEventos)
      .where(
        and(
          eq(calendarioEventos.suspendeClases, true),
          isNull(calendarioEventos.dadoDeBajaEn),
          lte(calendarioEventos.fechaInicio, fecha),
          gte(calendarioEventos.fechaFin, fecha),
        ),
      )
      .limit(1);
    return Boolean(row);
  }

  private map(row: EventoRow): EventoPersistido {
    return {
      id: row.id,
      anioAcademicoId: row.anioAcademicoId,
      titulo: row.titulo,
      descripcion: row.descripcion,
      tipo: row.tipo,
      fechaInicio: row.fechaInicio,
      fechaFin: row.fechaFin,
      suspendeClases: row.suspendeClases,
      personalLabora: row.personalLabora,
      creadoPorId: row.creadoPorId,
    };
  }
}
