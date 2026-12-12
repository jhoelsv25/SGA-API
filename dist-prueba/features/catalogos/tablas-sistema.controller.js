"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TablasSistemaController", {
    enumerable: true,
    get: function() {
        return TablasSistemaController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _constants = require("./constants");
const _dto = require("./dto");
const _tablassistemaservice = require("./tablas-sistema.service");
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
let TablasSistemaController = class TablasSistemaController {
    consultar(slug, usuario) {
        return this.service.consultar(slug, usuario);
    }
    crear(slug, dto, usuario, client) {
        return this.service.crear(slug, dto, usuario, client.ip);
    }
    actualizar(slug, id, dto, usuario, client) {
        return this.service.actualizar(slug, id, dto, usuario, client.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(":slug"),
    (0, _swagger.ApiOperation)({
        summary: "Una tabla del sistema con todos sus valores"
    }),
    _ts_param(0, (0, _common.Param)("slug")),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], TablasSistemaController.prototype, "consultar", null);
_ts_decorate([
    (0, _common.Post)(":slug/valores"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar un valor"
    }),
    _ts_param(0, (0, _common.Param)("slug")),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CrearValorDto === "undefined" ? Object : _dto.CrearValorDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], TablasSistemaController.prototype, "crear", null);
_ts_decorate([
    (0, _common.Patch)(":slug/valores/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar, dar de baja o reactivar un valor"
    }),
    _ts_param(0, (0, _common.Param)("slug")),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof _dto.ActualizarValorDto === "undefined" ? Object : _dto.ActualizarValorDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], TablasSistemaController.prototype, "actualizar", null);
TablasSistemaController = _ts_decorate([
    (0, _swagger.ApiTags)("Tablas del sistema"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENUS_TABLAS),
    (0, _common.Controller)("tablas-sistema"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _tablassistemaservice.TablasSistemaService === "undefined" ? Object : _tablassistemaservice.TablasSistemaService
    ])
], TablasSistemaController);

//# sourceMappingURL=tablas-sistema.controller.js.map