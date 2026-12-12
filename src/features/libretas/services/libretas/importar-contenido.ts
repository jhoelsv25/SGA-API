import { BadRequestException } from "@nestjs/common";
import type { ArchivoCarga, CandidatoLibreta, ClasificacionArchivo } from "../../interfaces";
import { construirClasificacionDesdeCandidato } from "../../utils/asignar-libreta.util";
import { leerLibreta } from "../../utils/leer-libreta";
import type { ContenidoLibreta } from "../../interfaces/contenido-libreta";

interface RevisionLibreta {
  archivo: ArchivoCarga;
  error?: string;
  clasificacion?: ClasificacionArchivo;
  contenido?: ContenidoLibreta;
}

async function revisarContenido(
  archivo: ArchivoCarga,
  candidatos: CandidatoLibreta[],
  incluirGrafica: boolean,
) {
  const contenido = await leerLibreta(archivo.buffer, incluirGrafica);
  if (!contenido) {
    return {
      error:
        "No se pudo leer el contenido. Selecciona una libreta de SIAGIE con texto seleccionable.",
    } as const;
  }

  const coincidencias = candidatos.filter(
    (candidato) => candidato.codigo === contenido.codigoEstudiante,
  );
  if (coincidencias.length !== 1) {
    return {
      error: "El código impreso debe coincidir con un único estudiante matriculado en SGA.",
    } as const;
  }

  const [candidato] = coincidencias;
  if (candidato.enSeccion && (!candidato.libretaId || !candidato.estado)) {
    return {
      error: "La matrícula todavía no tiene una libreta programada para este bimestre.",
    } as const;
  }

  return {
    contenido,
    clasificacion: construirClasificacionDesdeCandidato(
      archivo.nombre,
      candidato,
      contenido.codigoEstudiante,
      "contenido",
    ),
  } as const;
}

export async function revisarLote(
  archivos: ArchivoCarga[],
  candidatos: CandidatoLibreta[],
  incluirGrafica = false,
) {
  const nombres = new Set<string>();
  for (const archivo of archivos) {
    if (nombres.has(archivo.nombre)) {
      throw new BadRequestException(
        "Selecciona archivos con nombres distintos dentro de la carga.",
      );
    }
    nombres.add(archivo.nombre);
  }

  const revisiones: RevisionLibreta[] = [];
  for (const archivo of archivos) {
    revisiones.push({ archivo, ...(await revisarContenido(archivo, candidatos, incluirGrafica)) });
  }

  const porMatricula = new Map<string, number>();
  for (const revision of revisiones) {
    if (revision.clasificacion?.tipo !== "asignada") continue;
    const id = revision.clasificacion.matriculaId;
    porMatricula.set(id, (porMatricula.get(id) ?? 0) + 1);
  }
  return revisiones.map((revision) => {
    if (
      revision.clasificacion?.tipo === "asignada" &&
      (porMatricula.get(revision.clasificacion.matriculaId) ?? 0) > 1
    ) {
      return {
        archivo: revision.archivo,
        error: "Hay más de una libreta para el mismo estudiante en la carga.",
      };
    }
    return revision;
  });
}
