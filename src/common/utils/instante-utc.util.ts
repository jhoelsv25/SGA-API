/**
 * Las columnas `timestamp` sin zona guardan UTC y la base las devuelve como "YYYY-MM-DD HH:mm:ss".
 * Compararlas como texto o leerlas sin zona desplaza la hora: estas funciones fijan la zona.
 */

const TERMINA_CON_ZONA = /(Z|[+-]\d{2}:?\d{2})$/i;

/** Instante en ISO 8601 con zona. Un valor sin zona se entiende en UTC. */
export function isoDeInstanteUtc(valor: string): string {
  const conSeparador = valor.trim().replace(" ", "T");
  const conHora = conSeparador.includes("T") ? conSeparador : `${conSeparador}T00:00:00`;
  const conZona = TERMINA_CON_ZONA.test(conHora) ? conHora : `${conHora}Z`;
  return new Date(conZona).toISOString();
}

export function isoDeInstanteUtcOpcional(valor: string | null | undefined): string | null {
  return valor ? isoDeInstanteUtc(valor) : null;
}

/** `true` si `instante` es estrictamente posterior a `referencia`. */
export function esPosterior(instante: string, referencia: string): boolean {
  return Date.parse(isoDeInstanteUtc(instante)) > Date.parse(isoDeInstanteUtc(referencia));
}
