import * as crypto from "crypto";

/** Código corto y estable para reconocer el equipo. No sirve como clave de acceso. */
export function codigoDeEquipo(secretoHash: string): string {
  const base = crypto
    .createHash("sha256")
    .update(`codigo:${secretoHash}`)
    .digest("hex")
    .slice(0, 8)
    .toUpperCase();
  return `KSK-${base.slice(0, 4)}-${base.slice(4)}`;
}
