"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AutorizacionesBimestreController", {
    enumerable: true,
    get: function() {
        return AutorizacionesBimestreController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _autorizacionesservice = require("./autorizaciones.service");
const _constants = require("./constants");
const _dto = require("./dto");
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
let AutorizacionesBimestreController = class AutorizacionesBimestreController {
    consultar() {
        return this.service.consultar();
    }
    autorizar(dto, usuario, cliente) {
        return this.service.autorizar(dto, usuario.id, cliente.ip);
    }
    revocar(id, usuario, cliente) {
        return this.service.revocar(id, usuario.id, cliente.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Bimestres cerrados y autorizaciones otorgadas"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AutorizacionesBimestreController.prototype, "consultar", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.bimestre.autorizar"),
    (0, _swagger.ApiOperation)({
        summary: "Abrir un bimestre cerrado hasta una fecha (solo el Director)"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.AutorizarBimestreDto === "undefined" ? Object : _dto.AutorizarBimestreDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], AutorizacionesBimestreController.prototype, "autorizar", null);
_ts_decorate([
    (0, _common.Patch)(":id/revocar"),
    (0, _permisos.Permiso)("permiso.bimestre.autorizar"),
    (0, _swagger.ApiOperation)({
        summary: "Retirar una autorización antes de que venza (solo el Director)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], AutorizacionesBimestreController.prototype, "revocar", null);
AutorizacionesBimestreController = _ts_decorate([
    (0, _swagger.ApiTags)("Autorizaciones de bimestre cerrado"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("autorizaciones-bimestre"),
    (0, _decorators.MenuAccess)(_constants.MENU_AUTORIZACIONES_BIMESTRE),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _autorizacionesservice.AutorizacionesBimestreService === "undefined" ? Object : _autorizacionesservice.AutorizacionesBimestreService
    ])
], AutorizacionesBimestreController);

//# sourceMappingURL=autorizaciones.controller.js.map