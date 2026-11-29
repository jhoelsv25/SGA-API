import { LARGO_CODIGO } from "../constants";

export interface Vigencia {
  activo: boolean;
  vigenteDesde: string | null;
  vigenteHasta: string | null;
}

/** Se puede elegir si está activo y la fecha cae dentro de su vigencia (fechas incluidas). */
export function estaDisponible(valor: Vigencia, hoy: string): boolean {
  return (
    valor.activo &&
    (!valor.vigenteDesde || valor.vigenteDesde <= hoy) &&
    (!valor.vigenteHasta || hoy <= valor.vigenteHasta)
  );
}

/** Para comparar nombres sin distinguir mayúsculas, tildes ni espacios repetidos. */
export function nombreComparable(nombre: string): string {
  return nombre
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Código estable derivado del nombre, único entre los ya usados en la tabla. */
export function codigoDesdeNombre(nombre: string, usados: readonly string[]): string {
  const base =
    nombreComparable(nombre)
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, LARGO_CODIGO)
      .replace(/_+$/, "") || "valor";
  const ocupados = new Set(usados.map((c) => c.toLowerCase()));
  let codigo = base;
  for (let n = 2; ocupados.has(codigo); n++) {
    const sufijo = `_${n}`;
    codigo = `${base.slice(0, LARGO_CODIGO - sufijo.length)}${sufijo}`;
  }
  return codigo;
}
