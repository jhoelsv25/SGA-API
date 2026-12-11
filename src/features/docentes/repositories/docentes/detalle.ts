import { sql } from "drizzle-orm";
import type { DocenteResponseDto } from "../../dto";
import type { DocenteDetalleResponse } from "../../interfaces";
import type { DocentesRepositoryDeps } from "./deps";

type DetalleSqlPayload = Omit<DocenteDetalleResponse, "docente">;

const RESUMEN_VACIO: DocenteDetalleResponse["resumenSesiones"] = {
  total: 0,
  cumplidas: 0,
  parciales: 0,
  noCumplidas: 0,
  justificadas: 0,
  pendientes: 0,
  minutosPerdidos: 0,
};

/** Consulta el perfil académico y operativo del docente en un solo round-trip SQL. */
export async function obtenerDetalle(
  deps: DocentesRepositoryDeps,
  docente: DocenteResponseDto,
): Promise<DocenteDetalleResponse> {
  const result = (await deps.db.execute(sql`
    SELECT fn_obtener_detalle_docente(${docente.id}::uuid) AS resultado
  `)) as unknown as { rows?: Array<{ resultado?: DetalleSqlPayload }> };

  const payload = result.rows?.[0]?.resultado;

  return {
    docente,
    anioAcademico: payload?.anioAcademico ?? null,
    cargaActual: payload?.cargaActual ?? [],
    tutorias: payload?.tutorias ?? [],
    horarioSemanal: payload?.horarioSemanal ?? [],
    resumenSesiones: payload?.resumenSesiones ?? RESUMEN_VACIO,
    ultimasSesiones: payload?.ultimasSesiones ?? [],
    ultimasObservaciones: payload?.ultimasObservaciones ?? [],
  };
}
