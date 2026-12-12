"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InstrumentosObservacionController", {
    enumerable: true,
    get: function() {
        return InstrumentosObservacionController;
    }
});
const _permisos = require("../../../common/permisos");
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
let InstrumentosObservacionController = class InstrumentosObservacionController {
    listar() {
        return this.service.listar();
    }
    vigente() {
        return this.service.vigente();
    }
    crear(dto, usuario) {
        return this.service.crear(dto, (0, _observacionesactorhelper.actorDe)(usuario));
    }
    marcarVigente(id, usuario) {
        return this.service.marcarVigente(id, (0, _observacionesactorhelper.actorDe)(usuario));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Versiones del instrumento"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], InstrumentosObservacionController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Get)("vigente"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Versión vigente para observaciones nuevas"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], InstrumentosObservacionController.prototype, "vigente", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.observaciones.instrumentos"),
    (0, _swagger.ApiOperation)({
        summary: "Cargar una versión nueva (solo completa puede ser vigente)"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CrearInstrumentoDto === "undefined" ? Object : _dto.CrearInstrumentoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], InstrumentosObservacionController.prototype, "crear", null);
_ts_decorate([
    (0, _common.Patch)(":id/vigente"),
    (0, _permisos.Permiso)("permiso.observaciones.instrumentos"),
    (0, _swagger.ApiOperation)({
        summary: "Marcar una versión completa como la vigente"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], InstrumentosObservacionController.prototype, "marcarVigente", null);
InstrumentosObservacionController = _ts_decorate([
    (0, _swagger.ApiTags)("Instrumento de observación"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("instrumentos-observacion"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.InstrumentoObservacionService === "undefined" ? Object : _services.InstrumentoObservacionService
    ])
], InstrumentosObservacionController);

//# sourceMappingURL=instrumentos-observacion.controller.js.map