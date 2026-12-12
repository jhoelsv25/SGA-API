import { read, utils, type WorkBook } from "xlsx";
import { MENSAJES_IMPORTACION } from "../constants/importacion-asistencia.constants";

export interface EmpleadoLeido {
  /** «Employee ID» tal como sale del reloj (puede ser texto, como «DAVIDARROYO»). */
  codigo: string;
  nombre: string;
  departamento: string;
  /** Horas «HH:mm» de cada día con marcas, en el orden del archivo. Clave: YYYY-MM-DD. */
  marcas: Record<string, string[]>;
}

export interface LecturaAsistencia {
  hoja: string;
  periodoDesde: string;
  periodoHasta: string;
  empleados: EmpleadoLeido[];
  advertencias: string[];
}

export class ErrorLecturaExcel extends Error {}

const HORA = /^(\d{1,2}):(\d{2})$/;

const texto = (valor: unknown): string =>
  typeof valor === "string" || typeof valor === "number" ? String(valor).trim() : "";

function dosCifras(n: number): string {
  return String(n).padStart(2, "0");
}

function leerPeriodo(filas: unknown[][]): { desde: string; hasta: string } {
  for (const fila of filas.slice(0, 15)) {
    const encontrado =
      /Made\s*Date\s*:\s*(\d{4})\/(\d{2})\/(\d{2})\s*-\s*(\d{4})\/(\d{2})\/(\d{2})/i.exec(
        texto(fila[0]),
      );
    if (encontrado) {
      const [, a1, m1, d1, a2, m2, d2] = encontrado;
      return { desde: `${a1}-${m1}-${d1}`, hasta: `${a2}-${m2}-${d2}` };
    }
  }
  throw new ErrorLecturaExcel(MENSAJES_IMPORTACION.SIN_PERIODO);
}

/**
 * Lee la hoja de asistencia que exporta el reloj (el mismo formato en `.xls` y `.xlsx`): periodo en
 * «Made Date», encabezado «Employee ID | Name | Department | 1 … 31» y, por empleado, las horas de
 * cada día en la misma celda. La hoja se elige por nombre (variable de sistema); si no existe, falla.
 */
export function leerAsistenciaExcel(archivo: Buffer, nombreHoja: string): LecturaAsistencia {
  let libro: WorkBook;
  try {
    libro = read(archivo, { type: "buffer" });
  } catch {
    throw new ErrorLecturaExcel(MENSAJES_IMPORTACION.ARCHIVO_NO_LEGIBLE);
  }
  const buscada = nombreHoja.trim().toLowerCase();
  const hoja = libro.SheetNames.find((n) => n.trim().toLowerCase() === buscada);
  if (!hoja) {
    throw new ErrorLecturaExcel(
      MENSAJES_IMPORTACION.HOJA_NO_ENCONTRADA(nombreHoja, libro.SheetNames),
    );
  }
  const filas = utils.sheet_to_json<unknown[]>(libro.Sheets[hoja], {
    header: 1,
    defval: "",
    raw: false,
  });

  const periodo = leerPeriodo(filas);
  if (periodo.desde.slice(0, 7) !== periodo.hasta.slice(0, 7)) {
    throw new ErrorLecturaExcel(MENSAJES_IMPORTACION.PERIODO_NO_ES_UN_MES);
  }
  const anioMes = periodo.desde.slice(0, 7);

  const indiceEncabezado = filas.findIndex((f) => /^employee\s*id$/i.test(texto(f[0])));
  if (indiceEncabezado < 0) throw new ErrorLecturaExcel(MENSAJES_IMPORTACION.SIN_ENCABEZADO);
  const columnaDeDia = new Map<number, number>();
  filas[indiceEncabezado].forEach((celda, columna) => {
    const dia = Number(texto(celda));
    if (columna >= 3 && Number.isInteger(dia) && dia >= 1 && dia <= 31)
      columnaDeDia.set(columna, dia);
  });
  if (columnaDeDia.size === 0) throw new ErrorLecturaExcel(MENSAJES_IMPORTACION.SIN_ENCABEZADO);

  const advertencias: string[] = [];
  const empleados: EmpleadoLeido[] = [];
  for (const fila of filas.slice(indiceEncabezado + 1)) {
    const codigo = texto(fila[0]);
    if (!codigo) continue;
    const marcas: Record<string, string[]> = {};
    for (const [columna, dia] of columnaDeDia) {
      const celda = texto(fila[columna]);
      if (!celda) continue;
      const horas: string[] = [];
      for (const pieza of celda.split(/\s+/)) {
        const hora = HORA.exec(pieza);
        if (hora) horas.push(`${dosCifras(Number(hora[1]))}:${hora[2]}`);
        else
          advertencias.push(
            `Empleado ${codigo}, día ${dia}: «${pieza}» no es una hora y se ignoró.`,
          );
      }
      if (horas.length > 0) marcas[`${anioMes}-${dosCifras(dia)}`] = horas;
    }
    empleados.push({ codigo, nombre: texto(fila[1]), departamento: texto(fila[2]), marcas });
  }
  return {
    hoja,
    periodoDesde: periodo.desde,
    periodoHasta: periodo.hasta,
    empleados,
    advertencias,
  };
}
