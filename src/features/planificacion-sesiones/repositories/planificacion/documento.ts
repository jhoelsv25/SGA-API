import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import {
  cursosSeccion,
  docentes,
  estudiantes,
  matriculas,
  personas,
  planificacionesSesion,
  variablesSistema,
} from "../../../../core/database/schema";
import type { PlanificacionSesionesRepositoryDeps } from "./deps";
import { nombrePersona } from "./shared";

export async function lemaAnual(deps: PlanificacionSesionesRepositoryDeps): Promise<string> {
  const [fila] = await deps.db
    .select({ valor: variablesSistema.valor })
    .from(variablesSistema)
    .where(
      and(
        eq(variablesSistema.codigo, "institucion.lema_anual"),
        eq(variablesSistema.vigente, true),
      ),
    )
    .limit(1);
  return fila?.valor.trim() ?? "";
}

/** Estudiantes matriculados en cada `curso_seccion`, en orden alfabético (lista de cotejo). */
export async function estudiantesDeCursosSeccion(
  deps: PlanificacionSesionesRepositoryDeps,
  ids: string[],
): Promise<{ cursoSeccionId: string; nombre: string }[]> {
  if (ids.length === 0) return [];
  const filas = await deps.db
    .select({
      cursoSeccionId: cursosSeccion.id,
      paterno: personas.apellidoPaterno,
      materno: personas.apellidoMaterno,
      nombres: personas.nombres,
    })
    .from(cursosSeccion)
    .innerJoin(
      matriculas,
      and(eq(matriculas.seccionId, cursosSeccion.seccionId), eq(matriculas.estado, "matriculado")),
    )
    .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
    .innerJoin(personas, eq(personas.id, estudiantes.personaId))
    .where(inArray(cursosSeccion.id, ids))
    .orderBy(asc(personas.apellidoPaterno), asc(personas.apellidoMaterno), asc(personas.nombres));
  return filas.map((f) => ({
    cursoSeccionId: f.cursoSeccionId,
    nombre: `${[f.paterno, f.materno].filter(Boolean).join(" ")}, ${f.nombres}`,
  }));
}

/** Coordinador y acuerdos de la última planificación del docente: se proponen en la siguiente. */
export async function ultimosDatosDeDocente(
  deps: PlanificacionSesionesRepositoryDeps,
  docenteId: string,
): Promise<{ coordinador: string | null; unidad: string | null; acuerdos: string[] } | null> {
  const [fila] = await deps.db
    .select({
      coordinador: planificacionesSesion.coordinador,
      unidad: planificacionesSesion.unidad,
      acuerdos: planificacionesSesion.acuerdos,
    })
    .from(planificacionesSesion)
    .where(eq(planificacionesSesion.docenteId, docenteId))
    .orderBy(desc(planificacionesSesion.actualizadoEn))
    .limit(1);
  return fila ? { ...fila, acuerdos: fila.acuerdos as string[] } : null;
}

export async function nombreDeDocente(
  deps: PlanificacionSesionesRepositoryDeps,
  docenteId: string,
): Promise<string | null> {
  const [fila] = await deps.db
    .select({ nombre: nombrePersona })
    .from(docentes)
    .innerJoin(personas, eq(personas.id, docentes.personaId))
    .where(eq(docentes.id, docenteId))
    .limit(1);
  return fila?.nombre ?? null;
}

/** Mayor número de sesión del año para el mismo curso y grado que el bloque; 0 si no hay. */
export async function ultimoNumero(
  deps: PlanificacionSesionesRepositoryDeps,
  docenteId: string,
  horarioId: string,
): Promise<number> {
  const result = await deps.db.execute(sql`
    SELECT COALESCE(MAX(p.numero), 0)::int AS numero
    FROM planificaciones_sesion p
    JOIN horarios h ON h.id = p.horario_id
    JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
    JOIN secciones s ON s.id = cs.seccion_id
    JOIN horarios h0 ON h0.id = ${horarioId}
    JOIN cursos_seccion cs0 ON cs0.id = h0.curso_seccion_id
    JOIN secciones s0 ON s0.id = cs0.seccion_id
    WHERE p.docente_id = ${docenteId} AND cs.curso_id = cs0.curso_id
      AND s.grado_id = s0.grado_id AND s.anio_academico_id = s0.anio_academico_id`);
  return Number((result.rows[0] as { numero?: number } | undefined)?.numero ?? 0);
}
