import { minutosDelDia } from "../../marcaciones/utils";

/** Lo que se espera de la persona ese día: la primera clase del docente o el turno del personal. */
export interface ReferenciaDia {
  /** Hora en que debe estar: inicio de su primera sesión del día (docente) o entrada del turno. */
  entradaEsperada: string | null;
  /** Fin de su última sesión del día o salida del turno; sirve para saber si una marca única es entrada o salida. */
  salidaEsperada: string | null;
  /** Falso cuando no hay con qué medir (docente sin clases ese día): se ve la marca, pero no hay tardanza. */
  calculaTardanza: boolean;
}

export type EstadoDia = "sin_marcas" | "puntual" | "tardanza" | "sin_entrada" | "sin_referencia";

export interface DiaAnalizado {
  fecha: string;
  /** Todas las marcas del archivo, ordenadas. */
  marcas: string[];
  entrada: string | null;
  salida: string | null;
  entradaEsperada: string | null;
  salidaEsperada: string | null;
  minutosTardanza: number;
  estado: EstadoDia;
}

export interface TotalesTardanza {
  tardanzas: number;
  minutosTotales: number;
  /** Cada `tardanzasPorDescuento` tardanzas equivalen a un día de descuento. */
  diasDescuento: number;
  /** Tardanzas que no completan un grupo: se descuentan por minutos. */
  tardanzasSueltas: number;
  minutosSueltas: number;
}

const MEDIODIA = 12 * 60;

/** Ordena, quita repetidas y descarta las marcas pegadas a la anterior (rebote del dedo). */
export function depurarMarcas(marcas: readonly string[], minutosRebote: number): string[] {
  const ordenadas = [...new Set(marcas)].sort((a, b) => minutosDelDia(a) - minutosDelDia(b));
  const depuradas: string[] = [];
  for (const hora of ordenadas) {
    const anterior = depuradas[depuradas.length - 1];
    if (anterior !== undefined && minutosDelDia(hora) - minutosDelDia(anterior) < minutosRebote)
      continue;
    depuradas.push(hora);
  }
  return depuradas;
}

/** Con una sola marca: es la entrada si queda más cerca de la hora de entrada que de la de salida. */
function marcaUnicaEsEntrada(hora: string, referencia: ReferenciaDia): boolean {
  const minuto = minutosDelDia(hora);
  if (referencia.entradaEsperada && referencia.salidaEsperada) {
    const mitad =
      (minutosDelDia(referencia.entradaEsperada) + minutosDelDia(referencia.salidaEsperada)) / 2;
    return minuto < mitad;
  }
  return minuto < MEDIODIA;
}

/**
 * Un día de una persona. La entrada es la primera marca y la salida la última; con una sola marca se
 * decide por la hora. La tardanza se cuenta en minutos exactos desde el inicio de su primera sesión
 * (o la entrada del turno), sin segundos: 08:05 con inicio 08:05 es puntual y 08:06 es 1 minuto tarde.
 */
export function analizarDia(
  fecha: string,
  marcasCrudas: readonly string[],
  referencia: ReferenciaDia,
  toleranciaMin: number,
  minutosRebote: number,
): DiaAnalizado {
  const marcas = [...new Set(marcasCrudas)].sort((a, b) => minutosDelDia(a) - minutosDelDia(b));
  const base = {
    fecha,
    marcas,
    entradaEsperada: referencia.entradaEsperada?.slice(0, 5) ?? null,
    salidaEsperada: referencia.salidaEsperada?.slice(0, 5) ?? null,
  };
  const utiles = depurarMarcas(marcas, minutosRebote);
  if (utiles.length === 0) {
    return { ...base, entrada: null, salida: null, minutosTardanza: 0, estado: "sin_marcas" };
  }

  let entrada: string | null;
  let salida: string | null;
  if (utiles.length === 1) {
    const esEntrada = marcaUnicaEsEntrada(utiles[0], referencia);
    entrada = esEntrada ? utiles[0] : null;
    salida = esEntrada ? null : utiles[0];
  } else {
    entrada = utiles[0];
    salida = utiles[utiles.length - 1];
  }

  if (!referencia.calculaTardanza || !referencia.entradaEsperada) {
    return { ...base, entrada, salida, minutosTardanza: 0, estado: "sin_referencia" };
  }
  if (!entrada) {
    return { ...base, entrada, salida, minutosTardanza: 0, estado: "sin_entrada" };
  }
  const retraso = minutosDelDia(entrada) - minutosDelDia(referencia.entradaEsperada);
  if (retraso > toleranciaMin) {
    return { ...base, entrada, salida, minutosTardanza: retraso, estado: "tardanza" };
  }
  return { ...base, entrada, salida, minutosTardanza: 0, estado: "puntual" };
}

/**
 * Totales del mes. Las tardanzas se agrupan por orden de fecha de a `tardanzasPorDescuento`: cada grupo
 * completo es un día de descuento y las que sobran se descuentan por sus minutos (7 con grupos de 3:
 * 2 días y 1 tardanza por minutos; una sola en el mes: solo sus minutos).
 */
export function totalizarTardanzas(
  dias: readonly DiaAnalizado[],
  tardanzasPorDescuento: number,
): TotalesTardanza {
  const tardias = dias
    .filter((d) => d.estado === "tardanza")
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
  const tardanzas = tardias.length;
  const diasDescuento =
    tardanzasPorDescuento > 0 ? Math.floor(tardanzas / tardanzasPorDescuento) : 0;
  const tardanzasSueltas = tardanzas - diasDescuento * Math.max(tardanzasPorDescuento, 0);
  const minutosSueltas = tardias
    .slice(tardanzas - tardanzasSueltas)
    .reduce((suma, d) => suma + d.minutosTardanza, 0);
  return {
    tardanzas,
    minutosTotales: tardias.reduce((suma, d) => suma + d.minutosTardanza, 0),
    diasDescuento,
    tardanzasSueltas,
    minutosSueltas,
  };
}
