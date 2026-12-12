"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PendientesProyectoController", {
    enumerable: true,
    get: function() {
        return PendientesProyectoController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _constants = require("./constants");
const _dto = require("./dto");
const _pendientesproyectoservice = require("./pendientes-proyecto.service");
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
let PendientesProyectoController = class PendientesProyectoController {
    listar() {
        return this.service.listar();
    }
    crear(dto, user, client) {
        return this.service.crear(dto, user.id, client.ip);
    }
    actualizar(id, dto, user, client) {
        return this.service.actualizar(id, dto, user.id, client.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar los pendientes del proyecto"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], PendientesProyectoController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: "Anotar un pendiente"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreatePendienteDto === "undefined" ? Object : _dto.CreatePendienteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], PendientesProyectoController.prototype, "crear", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Editar un pendiente o cambiar su estado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdatePendienteDto === "undefined" ? Object : _dto.UpdatePendienteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], PendientesProyectoController.prototype, "actualizar", null);
PendientesProyectoController = _ts_decorate([
    (0, _swagger.ApiTags)("Proyecto - Pendientes (temporal)"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_PENDIENTES_PROYECTO),
    (0, _common.Controller)("pendientes-proyecto"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _pendientesproyectoservice.PendientesProyectoService === "undefined" ? Object : _pendientesproyectoservice.PendientesProyectoService
    ])
], PendientesProyectoController);

//# sourceMappingURL=pendientes-proyecto.controller.js.map