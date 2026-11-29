import { Inject, Injectable } from "@nestjs/common";
import { asc, eq, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "@/core/database";
import { pendientesProyecto } from "@/core/database/schema";

export type PendienteProyecto = typeof pendientesProyecto.$inferSelect;
export type NuevoPendiente = typeof pendientesProyecto.$inferInsert;

@Injectable()
export class PendientesProyectoRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  listar(): Promise<PendienteProyecto[]> {
    return this.db
      .select()
      .from(pendientesProyecto)
      .orderBy(asc(pendientesProyecto.creadoEn), asc(pendientesProyecto.codigo));
  }

  async buscarPorId(id: string): Promise<PendienteProyecto | null> {
    const [fila] = await this.db
      .select()
      .from(pendientesProyecto)
      .where(eq(pendientesProyecto.id, id));
    return fila ?? null;
  }

  async existeCodigo(codigo: string): Promise<boolean> {
    const [fila] = await this.db
      .select({ id: pendientesProyecto.id })
      .from(pendientesProyecto)
      .where(sql`lower(${pendientesProyecto.codigo}) = lower(${codigo})`)
      .limit(1);
    return Boolean(fila);
  }

  async crear(datos: NuevoPendiente): Promise<PendienteProyecto> {
    const [fila] = await this.db.insert(pendientesProyecto).values(datos).returning();
    return fila;
  }

  async actualizar(id: string, datos: Partial<NuevoPendiente>): Promise<PendienteProyecto> {
    const [fila] = await this.db
      .update(pendientesProyecto)
      .set({ ...datos, actualizadoEn: sql`CURRENT_TIMESTAMP` })
      .where(eq(pendientesProyecto.id, id))
      .returning();
    return fila;
  }
}
