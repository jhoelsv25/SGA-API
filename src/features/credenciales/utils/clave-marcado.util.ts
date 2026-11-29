import { randomInt } from "node:crypto";
import { hashSha256 } from "../../../common/utils";

/** RF-010 V9: el personal marca con un código de 3 o 4 cifras y una verificación de 1 o 2 caracteres. */
export const VARIABLES_CLAVE_MARCADO = {
  LONGITUD_CODIGO: { codigo: "marcacion.longitud_codigo", porDefecto: 4, minimo: 3, maximo: 4 },
  LONGITUD_VERIFICACION: {
    codigo: "marcacion.longitud_verificacion",
    porDefecto: 1,
    minimo: 1,
    maximo: 2,
  },
  PIN_PERSONAL: { codigo: "marcacion.pin_personal_habilitado", porDefecto: "true" },
} as const;

// Sin I, O ni Q: al leerlas en la lista impresa se confunden con 1 y 0.
const LETRAS_DE_VERIFICACION = "ABCDEFGHJKLMNPRSTUVWXYZ";

export function esCodigoDeMarcado(texto: string): boolean {
  return /^\d{3,4}$/.test(texto);
}

/** Las letras valen igual en mayúscula o minúscula. */
export function normalizarVerificacion(verificacion: string): string {
  return verificacion.trim().toLocaleUpperCase("es-PE");
}

export function hashVerificacion(personaId: string, verificacion: string): string {
  return hashSha256(`${personaId}:${normalizarVerificacion(verificacion)}`);
}

export function generarVerificacion(longitud: number): string {
  return Array.from(
    { length: longitud },
    () => LETRAS_DE_VERIFICACION[randomInt(LETRAS_DE_VERIFICACION.length)],
  ).join("");
}

/** Códigos al azar que nadie usa; null si no quedan suficientes con esa cantidad de cifras. */
export function generarCodigos(
  longitud: number,
  cantidad: number,
  usados: ReadonlySet<string>,
): string[] | null {
  const libres: string[] = [];
  for (let numero = 10 ** (longitud - 1); numero < 10 ** longitud; numero += 1) {
    const codigo = String(numero);
    if (!usados.has(codigo)) libres.push(codigo);
  }
  if (libres.length < cantidad) return null;
  return Array.from({ length: cantidad }, () => libres.splice(randomInt(libres.length), 1)[0]);
}
