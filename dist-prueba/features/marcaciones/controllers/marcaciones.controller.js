"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarcacionesController", {
    enumerable: true,
    get: function() {
        return MarcacionesController;
    }
});
const _llavekioskodecorator = require("../../equipos/decorators/llave-kiosko.decorator");
const _common = require("@nestjs/common");
const _throttler = require("@nestjs/throttler");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../../common/decorators");
const _constants = require("../../../common/constants");
const _conciliacionservice = require("../conciliacion/conciliacion.service");
const _controldiarioservice = require("../control-diario.service");
const _dto = require("../dto");
const _marcacionesservice = require("../services/marcaciones.service");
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
let MarcacionesController = class MarcacionesController {
    async marcarEnKiosko(llaveEquipo, dto) {
        return this.service.marcarEnKiosko(llaveEquipo, dto);
    }
    async identificarEnKiosko(llaveEquipo, dto) {
        return this.service.identificarCodigoEnKiosko(llaveEquipo, dto.codigo);
    }
    async registrarManual(dto, usuario, clientInfo) {
        return this.service.registrarManual(dto, usuario.id, clientInfo.ip);
    }
    async justificar(id, dto, usuario, clientInfo) {
        return this.service.justificar(id, dto, usuario.id, clientInfo.ip);
    }
    async panelDeHoy() {
        return this.service.panelDeHoy();
    }
    async conciliacion(query) {
        return this.conciliacionService.delDia(query.fecha);
    }
    async controlDiario(query) {
        return this.controlService.delDia(query.fecha);
    }
    async controlMensual(personaId, query) {
        return this.controlService.delMes(personaId, query.mes);
    }
    async reporte(query) {
        return this.service.reporte(query);
    }
    constructor(service, controlService, conciliacionService){
        this.service = service;
        this.controlService = controlService;
        this.conciliacionService = conciliacionService;
    }
};
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Post)("kiosko"),
    (0, _common.HttpCode)(200),
    (0, _throttler.Throttle)({
        long: {
            limit: 60,
            ttl: 60000
        }
    }),
    (0, _swagger.ApiOperation)({
        summary: "Marcar entrada o salida en un kiosko autorizado (código + PIN o verificación)",
        description: "El equipo firma el pedido con su llave. Usa la hora del servidor."
    }),
    (0, _llavekioskodecorator.FirmadoPorKiosko)(),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MarcacionKioskoResponseDto
    }),
    _ts_param(0, (0, _llavekioskodecorator.LlaveKiosko)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof _dto.MarcarKioskoDto === "undefined" ? Object : _dto.MarcarKioskoDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "marcarEnKiosko", null);
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Post)("kiosko/identificar"),
    (0, _common.HttpCode)(200),
    (0, _throttler.Throttle)({
        long: {
            limit: 60,
            ttl: 60000
        }
    }),
    (0, _swagger.ApiOperation)({
        summary: "Mostrar de quién es un código de marcado, antes de pedir la verificación",
        description: "Solo en kioskos autorizados: el equipo firma el pedido con su llave."
    }),
    (0, _llavekioskodecorator.FirmadoPorKiosko)(),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.IdentificacionKioskoResponseDto
    }),
    _ts_param(0, (0, _llavekioskodecorator.LlaveKiosko)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof _dto.IdentificarKioskoDto === "undefined" ? Object : _dto.IdentificarKioskoDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "identificarEnKiosko", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        desde: "fecha",
        hoySiFalta: true
    }),
    (0, _common.Post)("manual"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MARCACION_MANUAL),
    (0, _swagger.ApiOperation)({
        summary: "Registrar una marcación manual con hora real y observación"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MarcacionResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.RegistrarMarcacionManualDto === "undefined" ? Object : _dto.RegistrarMarcacionManualDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "registrarManual", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "marcacion",
        param: "id"
    }),
    (0, _common.Patch)(":id/justificar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MARCACIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Justificar una tardanza o salida anticipada"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la marcación"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MarcacionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.JustificarMarcacionDto === "undefined" ? Object : _dto.JustificarMarcacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "justificar", null);
_ts_decorate([
    (0, _common.Get)("hoy"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MARCACIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Panel en vivo de las marcaciones de hoy"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PanelMarcacionesHoyResponseDto
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "panelDeHoy", null);
_ts_decorate([
    (0, _common.Get)("conciliacion"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_CONCILIACION),
    (0, _swagger.ApiOperation)({
        summary: "Marcas de un día por vía, observaciones y sincronización del reloj"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ControlDiarioQueryDto === "undefined" ? Object : _dto.ControlDiarioQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "conciliacion", null);
_ts_decorate([
    (0, _common.Get)("control-diario"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MARCACIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Personal de un día: asistencia, horario esperado y sesiones de clase"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ControlDiarioResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ControlDiarioQueryDto === "undefined" ? Object : _dto.ControlDiarioQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "controlDiario", null);
_ts_decorate([
    (0, _common.Get)("control-diario/:personaId"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MARCACIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Historial de un mes de una persona del personal, día por día"
    }),
    (0, _swagger.ApiParam)({
        name: "personaId",
        description: "UUID de la persona"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ControlMensualResponseDto
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ControlMensualQueryDto === "undefined" ? Object : _dto.ControlMensualQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "controlMensual", null);
_ts_decorate([
    (0, _common.Get)("reporte"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MARCACIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Reporte de marcaciones por fecha, sección y persona (paginado)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ReporteMarcacionesResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ReporteMarcacionesQueryDto === "undefined" ? Object : _dto.ReporteMarcacionesQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MarcacionesController.prototype, "reporte", null);
MarcacionesController = _ts_decorate([
    (0, _swagger.ApiTags)("Marcaciones"),
    (0, _common.Controller)("marcaciones"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _marcacionesservice.MarcacionesService === "undefined" ? Object : _marcacionesservice.MarcacionesService,
        typeof _controldiarioservice.ControlDiarioService === "undefined" ? Object : _controldiarioservice.ControlDiarioService,
        typeof _conciliacionservice.ConciliacionService === "undefined" ? Object : _conciliacionservice.ConciliacionService
    ])
], MarcacionesController);

//# sourceMappingURL=marcaciones.controller.js.map