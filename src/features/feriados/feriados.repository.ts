import { Inject, Injectable } from "@nestjs/common";
import { asc, eq, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../core/database";
import { feriados } from "../../core/database/schema";

export type Feriado = typeof feriados.$inferSelect;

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

  /** Da de baja el feriado: deja de suspender clases en todos los años, pero no se borra. */
  async darDeBaja(id: string, actorId: string, motivo: string): Promise<void> {
    await this.db
      .update(feriados)
      .set({
        vigente: false,
        motivoBaja: motivo,
        dadoDeBajaEn: sql`CURRENT_TIMESTAMP`,
        dadoDeBajaPorId: actorId,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(feriados.id, id));
  }

  /** Vuelve a activar un feriado dado de baja. */
  async reactivar(id: string): Promise<void> {
    await this.db
      .update(feriados)
      .set({
        vigente: true,
        motivoBaja: null,
        dadoDeBajaEn: null,
        dadoDeBajaPorId: null,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(feriados.id, id));
  }
}
