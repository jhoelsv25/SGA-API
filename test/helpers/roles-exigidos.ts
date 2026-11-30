import "reflect-metadata";
import { ROLES_KEY } from "@/common/decorators/roles.decorator";
import { RequierePermiso, rolesDe } from "@/common/permisos";

/** Roles que hoy dejan pasar: los fijos de `@Roles` o los del permiso con su valor inicial. */
export function rolesExigidos(objetivo: object): readonly string[] | undefined {
  const exigido = Reflect.getMetadata(ROLES_KEY, objetivo) as
    string[] | RequierePermiso | undefined;
  return exigido instanceof RequierePermiso ? rolesDe(exigido.codigo) : exigido;
}
