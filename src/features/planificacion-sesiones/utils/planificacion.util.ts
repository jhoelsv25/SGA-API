import { MENSAJES_PLANIFICACION } from "../constants";

const aMinutos = (hora: string): number => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

/** Duración del bloque en minutos (`HH:MM[:SS]`). */
export function duracionBloqueMin(horaInicio: string, horaFin: string): number {
  return aMinutos(horaFin) - aMinutos(horaInicio);
}

/** Día ISO (1 = lunes … 7 = domingo) de una fecha `AAAA-MM-DD`. */
export function diaSemanaIso(fecha: string): number {
  const dia = new Date(`${fecha}T00:00:00Z`).getUTCDay();
  return dia === 0 ? 7 : dia;
}

export function sumarDiasFecha(fecha: string, dias: number): string {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/** Lunes de la semana que contiene la fecha. */
export function lunesDe(fecha: string): string {
  return sumarDiasFecha(fecha, 1 - diaSemanaIso(fecha));
}

/**
 * Lo que falta para publicar la planificación (`lista`). Pedido del 2026-12-12: basta el tema; el
 * documento completo (competencias, momentos y evaluación) es opcional. Vacío = se puede publicar.
 */
export function faltantesParaLista(datos: { titulo: string | null }): string[] {
  return datos.titulo?.trim() ? [] : [MENSAJES_PLANIFICACION.FALTA_TEMA];
}

export function hayMomentosRepetidos(momentos: { momento: string }[]): boolean {
  return new Set(momentos.map((m) => m.momento)).size !== momentos.length;
}

/** Quita los criterios vacíos sin separar a cada uno de su descripción (RF-024 V3). */
export function criteriosConDescripcion(criterios?: string[], descripciones?: string[]) {
  const pares = (criterios ?? [])
    .map((c, i) => ({ criterio: c.trim(), descripcion: descripciones?.[i]?.trim() ?? "" }))
    .filter((p) => p.criterio);
  return {
    criterios: pares.map((p) => p.criterio),
    criteriosDescripcion: pares.map((p) => p.descripcion),
  };
}
