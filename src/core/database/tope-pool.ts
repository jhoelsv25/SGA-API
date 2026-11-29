/** El pooler de Supabase en modo sesión (puerto 5432) admite 15 clientes en total. */
const POOLER_SESION_SUPABASE = /@[^/?]*\.pooler\.supabase\.com:5432(?=[/?]|$)/;

/** Deja margen para la conexión que escucha al reloj y para otros programas conectados. */
const TOPE_CON_POOLER_SESION = 10;
const TOPE_GENERAL = 20;

export function topeDelPool(connectionString: string, configurado?: string | number): number {
  const valor = Number(configurado);
  if (Number.isInteger(valor) && valor > 0) return valor;
  return POOLER_SESION_SUPABASE.test(connectionString) ? TOPE_CON_POOLER_SESION : TOPE_GENERAL;
}
