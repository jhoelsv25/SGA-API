"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MenuAccessGuard", {
    enumerable: true,
    get: function() {
        return MenuAccessGuard;
    }
});
const _common = require("@nestjs/common");
const _core = require("@nestjs/core");
const _menuaccessdecorator = require("../decorators/menu-access.decorator");
const _rolmenusservice = require("../services/rol-menus.service");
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
let MenuAccessGuard = class MenuAccessGuard {
    async canActivate(context) {
        const metadata = this.reflector.getAllAndOverride(_menuaccessdecorator.MENU_ACCESS_KEY, [
            context.getHandler(),
            context.getClass()
        ]);
        if (!metadata) {
            return true;
        }
        const user = context.switchToHttp().getRequest().user;
        if (!user?.roleId) {
            return false;
        }
        if (user.role === "Administrador") {
            return true;
        }
        const rutas = Array.isArray(metadata) ? metadata : [
            metadata
        ];
        if (rutas.length === 0) {
            return true;
        }
        const verificaciones = await Promise.all(rutas.map((ruta)=>this.rolMenus.tieneMenu(user.roleId, ruta)));
        const tieneAcceso = verificaciones.some((acceso)=>acceso === true);
        if (!tieneAcceso) {
            throw new _common.ForbiddenException("Su rol no tiene acceso a esta opción.");
        }
        return true;
    }
    constructor(reflector, rolMenus){
        this.reflector = reflector;
        this.rolMenus = rolMenus;
    }
};
MenuAccessGuard = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _core.Reflector === "undefined" ? Object : _core.Reflector,
        typeof _rolmenusservice.RolMenusService === "undefined" ? Object : _rolmenusservice.RolMenusService
    ])
], MenuAccessGuard);

//# sourceMappingURL=menu-access.guard.js.map