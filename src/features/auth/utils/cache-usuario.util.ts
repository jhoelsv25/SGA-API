/** Clave de caché con los datos del usuario que valida cada pedido. Borrarla obliga a revisar la base. */
export function claveCacheUsuario(usuarioId: string): string {
  return `auth:jwt:${usuarioId}`;
}
