import { Inject, Injectable } from "@nestjs/common";
import { and, asc, eq, isNotNull, isNull, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../core/database";
import { aniosAcademicos, calendarioEventos, feriados } from "../../core/database/schema";

export type Feriado = typeof feriados.$inferSelect;

/** Años escolares cuyo calendario aún se puede tocar. */
const anioAbierto = sql`${calendarioEventos.anioAcademicoId} IN (
  SELECT ${aniosAcademicos.id} FROM ${aniosAcademicos} WHERE ${aniosAcademicos.estado} <> 'cerrado'
)`;

@Injectable()
export class FeriadosRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  listar(anio: number): Promise<Feriado[]> {
    return this.db
      .select()
      .from(feriados)
      .where(sql`EXTRACT(YEAR FROM ${feriados.fecha}) = ${anio}`)
      .orderBy(asc(feriados.fecha), asc(feriados.nombre));
  }

  async buscar(id: string): Promise<Feriado | null> {
    const [fila] = await this.db.select().from(feriados).where(eq(feriados.id, id)).limit(1);
    return fila ?? null;
  }

  /** Da de baja el feriado y sus copias en los calendarios de años no cerrados. */
  async darDeBaja(id: string, actorId: string, motivo: string): Promise<void> {
    await this.db.transaction(async (tx) => {
      await tx
        .update(feriados)
        .set({
          vigente: false,
          motivoBaja: motivo,
          dadoDeBajaEn: sql`CURRENT_TIMESTAMP`,
          dadoDeBajaPorId: actorId,
          actualizadoEn: sql`CURRENT_TIMESTAMP`,
        })
        .where(eq(feriados.id, id));
      await tx
        .update(calendarioEventos)
        .set({
          dadoDeBajaEn: sql`CURRENT_TIMESTAMP`,
          dadoDeBajaPorId: actorId,
          motivoBaja: motivo,
          actualizadoEn: sql`CURRENT_TIMESTAMP`,
        })
        .where(
          and(
            eq(calendarioEventos.feriadoId, id),
            isNull(calendarioEventos.dadoDeBajaEn),
            anioAbierto,
          ),
        );
    });
  }

  /** Vuelve a activar el feriado y sus copias; los años que no lo tenían lo reciben. */
  async reactivar(id: string): Promise<void> {
    await this.db.transaction(async (tx) => {
      await tx
        .update(feriados)
        .set({
          vigente: true,
          motivoBaja: null,
          dadoDeBajaEn: null,
          dadoDeBajaPorId: null,
          actualizadoEn: sql`CURRENT_TIMESTAMP`,
        })
        .where(eq(feriados.id, id));
      await tx
        .update(calendarioEventos)
        .set({
          dadoDeBajaEn: null,
          dadoDeBajaPorId: null,
          motivoBaja: null,
          actualizadoEn: sql`CURRENT_TIMESTAMP`,
        })
        .where(
          and(
            eq(calendarioEventos.feriadoId, id),
            isNotNull(calendarioEventos.dadoDeBajaEn),
            anioAbierto,
          ),
        );
      await tx.execute(sql`SELECT fn_sincronizar_feriados()`);
    });
  }
}
