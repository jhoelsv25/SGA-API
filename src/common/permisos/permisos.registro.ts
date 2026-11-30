import { CATALOGO_PERMISOS } from "./permisos.catalogo";

export type CodigoPermiso = keyof typeof CATALOGO_PERMISOS;

export const PREFIJO_PERMISO = "permiso.";
export const MODULO_PERMISOS = "permisos";

/** Lo configurado en las variables del sistema; lo mantiene `PermisosService`. */
let configurados = new Map<string, readonly string[]>();

export const separarRoles = (valor: string): string[] =>
  valor
    .split(",")
    .map((rol) => rol.trim())
    .filter(Boolean);

export function guardarConfigurados(valores: ReadonlyMap<string, string>): void {
  configurados = new Map([...valores].map(([codigo, valor]) => [codigo, separarRoles(valor)]));
}

/** Roles que hoy tienen el permiso: los de la variable o, si no existe, los iniciales. */
export function rolesDe(codigo: CodigoPermiso): readonly string[] {
  return configurados.get(codigo) ?? CATALOGO_PERMISOS[codigo].roles;
}

export function tienePermiso(codigo: CodigoPermiso, rol: string | undefined): boolean {
  const buscado = rol?.toLowerCase();
  return rolesDe(codigo).some((x) => x.toLowerCase() === buscado);
}
