import { desc, inArray, sql } from "drizzle-orm";
import type { Database } from "@/core/database";
import { aniosAcademicos } from "@/core/database/schema";

/** Año con el que se trabaja cuando la petición no lo indica: el en curso o, si no, el reabierto. */
export async function buscarAnioEnCurso(db: Database): Promise<string | null> {
  const [fila] = await db
    .select({ id: aniosAcademicos.id })
    .from(aniosAcademicos)
    .where(inArray(aniosAcademicos.estado, ["en_curso", "reabierto"]))
    .orderBy(sql`(${aniosAcademicos.estado} = 'en_curso') DESC`, desc(aniosAcademicos.anio))
    .limit(1);
  return fila?.id ?? null;
}
