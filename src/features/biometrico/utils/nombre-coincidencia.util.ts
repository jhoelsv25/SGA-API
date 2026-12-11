/** Palabras de un nombre: mayúsculas, sin tildes ni signos, sin repetir; el orden no importa. */
export function palabrasDeNombre(nombre: string | null | undefined): string[] {
  const limpio = (nombre ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9Ñ ]+/g, " ");
  return [...new Set(limpio.split(/\s+/).filter((p) => p.length > 0))];
}

/**
 * Puntaje de 0 a 1: palabras en común entre el nombre del reloj y el de la persona, sobre las del nombre más corto.
 * (El reloj suele guardar nombres recortados, como «JUAN PEREZ».) Devuelve `null` si alguno de los dos está vacío.
 */
export function puntajeCoincidenciaNombre(
  nombreReloj: string | null | undefined,
  nombrePersona: string | null | undefined,
): number | null {
  const a = palabrasDeNombre(nombreReloj);
  const b = palabrasDeNombre(nombrePersona);
  if (a.length === 0 || b.length === 0) return null;
  const enB = new Set(b);
  const comunes = a.filter((p) => enB.has(p)).length;
  return Math.round((comunes / Math.min(a.length, b.length)) * 100) / 100;
}

/** Por debajo de este puntaje casi ninguna palabra coincide. */
export const UMBRAL_NO_COINCIDE = 0.5;
