"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MisObservacionesController", {
    enumerable: true,
    get: function() {
        return MisObservacionesController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _dto = require("../dto");
const _services = require("../services");
const _observacionesactorhelper = require("./observaciones-actor.helper");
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
let MisObservacionesController = class MisObservacionesController {
    listar(usuario) {
        return this.service.listar((0, _observacionesactorhelper.actorDe)(usuario));
    }
    detalle(id, usuario) {
        return this.service.detalle(id, (0, _observacionesactorhelper.actorDe)(usuario));
    }
    enterado(id, usuario) {
        return this.service.enterado(id, (0, _observacionesactorhelper.actorDe)(usuario));
    }
    comentar(id, dto, usuario) {
        return this.service.comentar(id, dto, (0, _observacionesactorhelper.actorDe)(usuario));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Próximas observaciones y retroalimentadas con niveles y compromisos"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], MisObservacionesController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Una observación propia; solo visible tras la retroalimentación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], MisObservacionesController.prototype, "detalle", null);
_ts_decorate([
    (0, _common.Post)(":id/enterado"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar el enterado con fecha"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], MisObservacionesController.prototype, "enterado", null);
_ts_decorate([
    (0, _common.Post)(":id/comentario"),
    (0, _swagger.ApiOperation)({
        summary: "Dejar un comentario (una sola vez y dentro del plazo)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ComentarioDocenteDto === "undefined" ? Object : _dto.ComentarioDocenteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], MisObservacionesController.prototype, "comentar", null);
MisObservacionesController = _ts_decorate([
    (0, _swagger.ApiTags)("Mis observaciones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("mis-observaciones"),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_OBSERVACIONES),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.MisObservacionesService === "undefined" ? Object : _services.MisObservacionesService
    ])
], MisObservacionesController);

//# sourceMappingURL=mis-observaciones.controller.js.map