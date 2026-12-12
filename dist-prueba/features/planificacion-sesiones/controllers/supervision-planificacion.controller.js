"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SupervisionPlanificacionController", {
    enumerable: true,
    get: function() {
        return SupervisionPlanificacionController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _dto = require("../dto");
const _planificacionsesionescontroller = require("./planificacion-sesiones.controller");
const _supervisionplanificacionservice = require("../services/supervision-planificacion.service");
const _bimestreabiertoguard = require("../../cierre-bimestre/bimestre-abierto.guard");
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
let SupervisionPlanificacionController = class SupervisionPlanificacionController {
    panel(query) {
        return this.service.panel(query.fecha);
    }
    historial(query) {
        return this.service.historial(query);
    }
    detalle(id) {
        return this.service.detalle(id);
    }
    documento(id) {
        return this.service.documento(id);
    }
    comentar(id, dto, usuario) {
        return this.service.comentar(id, dto.texto, (0, _planificacionsesionescontroller.actorDe)(usuario));
    }
    horasReales(sesionId, dto, usuario) {
        return this.service.registrarHorasReales(sesionId, dto, (0, _planificacionsesionescontroller.actorDe)(usuario));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Sesiones del día con su planificación («Sin planificación» si falta)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SupervisionQueryDto === "undefined" ? Object : _dto.SupervisionQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], SupervisionPlanificacionController.prototype, "panel", null);
_ts_decorate([
    (0, _common.Get)("historial"),
    (0, _swagger.ApiOperation)({
        summary: "Planificaciones de cualquier día o docente, en solo lectura"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.HistorialSupervisionQueryDto === "undefined" ? Object : _dto.HistorialSupervisionQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], SupervisionPlanificacionController.prototype, "historial", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Una planificación en solo lectura"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], SupervisionPlanificacionController.prototype, "detalle", null);
_ts_decorate([
    (0, _common.Get)(":id/documento"),
    (0, _swagger.ApiOperation)({
        summary: "Ver el documento de la sesión, en solo lectura"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], SupervisionPlanificacionController.prototype, "documento", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "planificacion",
        param: "id"
    }),
    (0, _common.Post)(":id/comentarios"),
    (0, _swagger.ApiOperation)({
        summary: "Dejar un comentario al docente"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ComentarioPlanificacionDto === "undefined" ? Object : _dto.ComentarioPlanificacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], SupervisionPlanificacionController.prototype, "comentar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "sesion",
        param: "sesionId"
    }),
    (0, _common.Put)("sesiones/:sesionId/horas-reales"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar las horas reales en el aula (o «no estuvo en el aula»)"
    }),
    _ts_param(0, (0, _common.Param)("sesionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.VerificacionAulaDto === "undefined" ? Object : _dto.VerificacionAulaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], SupervisionPlanificacionController.prototype, "horasReales", null);
SupervisionPlanificacionController = _ts_decorate([
    (0, _swagger.ApiTags)("Supervisión de planificaciones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("supervision-planificaciones"),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _supervisionplanificacionservice.SupervisionPlanificacionService === "undefined" ? Object : _supervisionplanificacionservice.SupervisionPlanificacionService
    ])
], SupervisionPlanificacionController);

//# sourceMappingURL=supervision-planificacion.controller.js.map