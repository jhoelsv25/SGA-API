import { and, asc, eq, gte, lte, sql, type SQL } from "drizzle-orm";
import type { Database } from "../../core/database";
import { feriados } from "../../core/database/schema";

/**
 * Los feriados nacionales se leen directo del catálogo `feriados` (migraciones 0082 y 0083), por fecha y sin
 * depender del año escolar: rigen de 2026 a 2035 desde la migración. Solo cuentan los vigentes; uno
 * dado de baja deja de suspender clases.
 */
export function feriadosVigentesEnRango(
  db: Database,
  desde: string,
  hasta: string,
): Promise<{ id: string; fecha: string; nombre: string; norma: string | null }[]> {
  return db
    .select({
      id: feriados.id,
      fecha: feriados.fecha,
      nombre: feriados.nombre,
      norma: feriados.norma,
    })
    .from(feriados)
    .where(and(eq(feriados.vigente, true), gte(feriados.fecha, desde), lte(feriados.fecha, hasta)))
    .orderBy(asc(feriados.fecha));
}

/** `true` si la fecha (expresión SQL de tipo date) es un feriado nacional vigente. */
export function esFeriadoVigente(fecha: SQL): SQL {
  return sql`EXISTS (SELECT 1 FROM ${feriados} WHERE ${feriados.vigente} AND ${feriados.fecha} = ${fecha})`;
}
