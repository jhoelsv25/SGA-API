import { sql } from "drizzle-orm";
import { calendarioEventos, horarios, secciones, sesionesClase } from "@/core/database/schema";
import { esFeriadoVigente } from "@/features/feriados/feriados.sql";

/** Excluye de los cómputos las sesiones sin firma que ya quedaron en un día sin clases. */
export const sesionComputable = sql`NOT (
  ${sesionesClase.estado} IN ('pendiente', 'no_cumplida', 'justificada')
  AND ${sesionesClase.firmadaInicioEn} IS NULL
  AND ${sesionesClase.firmadaFinEn} IS NULL
  AND (${esFeriadoVigente(sql`${sesionesClase.fecha}`)} OR EXISTS (
    SELECT 1
    FROM ${calendarioEventos} evento
    INNER JOIN ${secciones} seccion_evento
      ON seccion_evento.anio_academico_id = evento.anio_academico_id
    INNER JOIN ${horarios} horario_evento
      ON horario_evento.seccion_id = seccion_evento.id
    WHERE horario_evento.id = ${sesionesClase.horarioId}
      AND evento.suspende_clases
      AND evento.dado_de_baja_en IS NULL
      AND ${sesionesClase.fecha} BETWEEN evento.fecha_inicio AND evento.fecha_fin
  ))
)`;
