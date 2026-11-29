import { sql } from "drizzle-orm";
import { autorizacionesBimestre, periodosAcademicos } from "../../core/database/schema";

const hoyEnLimaSql = sql`(now() AT TIME ZONE 'America/Lima')::date`;

/**
 * El bimestre de la fila tiene una autorización del Director que sigue vigente. La tabla exterior se
 * nombra completa: en una consulta de una sola tabla Drizzle quita el prefijo de las columnas.
 */
export const autorizacionVigenteSql = sql`EXISTS (
  SELECT 1 FROM ${autorizacionesBimestre}
  WHERE ${autorizacionesBimestre.periodoId} = ${periodosAcademicos}."id"
    AND ${autorizacionesBimestre.revocadaEn} IS NULL
    AND ${autorizacionesBimestre.vigenteHasta} >= ${hoyEnLimaSql}
)`;

/** Cerrado y sin autorización: no se puede modificar ningún dato suyo. */
export const bimestreBloqueadoSql = sql`(${periodosAcademicos.estado} = 'cerrado' AND NOT ${autorizacionVigenteSql})`;

/**
 * Estado con el que se decide si se puede modificar: un bimestre cerrado con autorización vigente
 * figura como «autorizado», que no bloquea ni lo hace pasar por el bimestre en curso.
 */
export const estadoParaModificarSql = sql<string>`CASE
  WHEN ${periodosAcademicos.estado} = 'cerrado' AND ${autorizacionVigenteSql} THEN 'autorizado'
  ELSE ${periodosAcademicos.estado} END`;
