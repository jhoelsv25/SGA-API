"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MiPerfilController", {
    enumerable: true,
    get: function() {
        return MiPerfilController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _miperfilservice = require("./mi-perfil.service");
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
let MiPerfilController = class MiPerfilController {
    obtener(usuario) {
        return this.service.obtener(usuario);
    }
    actualizar(cambios, usuario, cliente) {
        return this.service.actualizar(usuario, cambios, cliente.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Mis datos de persona, mis fichas y mi cuenta, con lo que puedo editar"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], MiPerfilController.prototype, "obtener", null);
_ts_decorate([
    (0, _common.Patch)(),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar mis datos; solo los campos que las variables perfil.campos_editables_* permiten"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CambiosPerfil === "undefined" ? Object : CambiosPerfil,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], MiPerfilController.prototype, "actualizar", null);
MiPerfilController = _ts_decorate([
    (0, _swagger.ApiTags)("Mi perfil"),
    (0, _common.Controller)("mi-perfil"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _miperfilservice.MiPerfilService === "undefined" ? Object : _miperfilservice.MiPerfilService
    ])
], MiPerfilController);

//# sourceMappingURL=mi-perfil.controller.js.map