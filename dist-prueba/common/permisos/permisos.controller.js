"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PermisosController", {
    enumerable: true,
    get: function() {
        return PermisosController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../decorators");
const _permisosservice = require("./permisos.service");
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
let PermisosController = class PermisosController {
    async mios(usuario) {
        return {
            permisos: await this.permisos.delRol(usuario.role)
        };
    }
    constructor(permisos){
        this.permisos = permisos;
    }
};
_ts_decorate([
    (0, _common.Get)("mios"),
    (0, _swagger.ApiOperation)({
        summary: "Permisos del rol activo"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], PermisosController.prototype, "mios", null);
PermisosController = _ts_decorate([
    (0, _swagger.ApiTags)("Permisos"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("permisos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _permisosservice.PermisosService === "undefined" ? Object : _permisosservice.PermisosService
    ])
], PermisosController);

//# sourceMappingURL=permisos.controller.js.map