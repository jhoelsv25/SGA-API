import { SetMetadata } from "@nestjs/common";
import { ROLES_KEY } from "../decorators/roles.decorator";
import type { CodigoPermiso } from "./permisos.registro";

export class RequierePermiso {
  constructor(readonly codigo: CodigoPermiso) {}
}

/**
 * Deja pasar a los roles configurados en la variable del permiso. Usa la misma clave que `@Roles`
 * para que lo puesto en un método siga mandando sobre lo puesto en la clase.
 */
export const Permiso = (codigo: CodigoPermiso) =>
  SetMetadata(ROLES_KEY, new RequierePermiso(codigo));
