import { MENU_ALTERNATIVO_KEY } from "../decorators/menu-alternativo.decorator";
import { RolMenusService } from "../services/rol-menus.service";
import { CanActivate, ExecutionContext, Injectable, Optional } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { ROLES_KEY } from "../decorators/roles.decorator";
import { RequierePermiso } from "../permisos/permiso.decorator";
import { rolesDe } from "../permisos/permisos.registro";
import { PermisosService } from "../permisos/permisos.service";

interface RequestUser {
  roleId?: string;
  role?: string;
  roles?: string[];
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly rolMenus: RolMenusService,
    @Optional() private readonly permisos?: PermisosService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const exigido = this.reflector.getAllAndOverride<string[] | RequierePermiso>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!exigido || (Array.isArray(exigido) && exigido.length === 0)) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{ user?: RequestUser }>();
    const user = request.user;

    if (!user) {
      return false;
    }

    let requiredRoles: readonly string[];
    if (exigido instanceof RequierePermiso) {
      await this.permisos?.refrescarSiVence();
      requiredRoles = rolesDe(exigido.codigo);
    } else {
      requiredRoles = exigido;
    }

    if (user.role && requiredRoles.includes(user.role)) {
      return true;
    }

    if (user.roles && user.roles.some((r) => requiredRoles.includes(r))) {
      return true;
    }

    const alternativas = this.reflector.getAllAndOverride<string | string[] | undefined>(
      MENU_ALTERNATIVO_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!alternativas || !user.roleId) return false;
    for (const ruta of [alternativas].flat()) {
      if (await this.rolMenus.tieneMenu(user.roleId, ruta)) return true;
    }
    return false;
  }
}
