"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RolesGuard", {
    enumerable: true,
    get: function() {
        return RolesGuard;
    }
});
const _menualternativodecorator = require("../decorators/menu-alternativo.decorator");
const _rolmenusservice = require("../services/rol-menus.service");
const _common = require("@nestjs/common");
const _core = require("@nestjs/core");
const _rolesdecorator = require("../decorators/roles.decorator");
const _permisodecorator = require("../permisos/permiso.decorator");
const _permisosregistro = require("../permisos/permisos.registro");
const _permisosservice = require("../permisos/permisos.service");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let RolesGuard = class RolesGuard {
    async canActivate(context) {
        const exigido = this.reflector.getAllAndOverride(_rolesdecorator.ROLES_KEY, [
            context.getHandler(),
            context.getClass()
        ]);
        if (!exigido || Array.isArray(exigido) && exigido.length === 0) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        if (!user) {
            return false;
        }
        let requiredRoles;
        if (exigido instanceof _permisodecorator.RequierePermiso) {
            await this.permisos?.refrescarSiVence();
            requiredRoles = (0, _permisosregistro.rolesDe)(exigido.codigo);
        } else {
            requiredRoles = exigido;
        }
        if (user.role && requiredRoles.includes(user.role)) {
            return true;
        }
        if (user.roles && user.roles.some((r)=>requiredRoles.includes(r))) {
            return true;
        }
        const alternativas = this.reflector.getAllAndOverride(_menualternativodecorator.MENU_ALTERNATIVO_KEY, [
            context.getHandler(),
            context.getClass()
        ]);
        if (!alternativas || !user.roleId) return false;
        for (const ruta of [
            alternativas
        ].flat()){
            if (await this.rolMenus.tieneMenu(user.roleId, ruta)) return true;
        }
        return false;
    }
    constructor(reflector, rolMenus, permisos){
        this.reflector = reflector;
        this.rolMenus = rolMenus;
        this.permisos = permisos;
    }
};
RolesGuard = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _core.Reflector === "undefined" ? Object : _core.Reflector,
        typeof _rolmenusservice.RolMenusService === "undefined" ? Object : _rolmenusservice.RolMenusService,
        typeof _permisosservice.PermisosService === "undefined" ? Object : _permisosservice.PermisosService
    ])
], RolesGuard);

//# sourceMappingURL=roles.guard.js.map