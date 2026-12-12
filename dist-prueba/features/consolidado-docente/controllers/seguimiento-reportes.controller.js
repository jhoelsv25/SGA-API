"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SeguimientoReportesController", {
    enumerable: true,
    get: function() {
        return SeguimientoReportesController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _dto = require("../dto");
const _seguimientoreportesservice = require("../services/seguimiento-reportes.service");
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
const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
function actorDe(usuario) {
    return {
        id: usuario.id,
        roleId: usuario.roleId,
        role: usuario.role,
        personaId: usuario.personaId
    };
}
let SeguimientoReportesController = class SeguimientoReportesController {
    pendientes(query, usuario) {
        return this.service.pendientes(query, actorDe(usuario));
    }
    async exportarPendientes(query, usuario, res) {
        const buffer = await this.service.exportarPendientes(query, actorDe(usuario), usuario.username);
        res.set({
            "Content-Type": XLSX,
            "Content-Disposition": `attachment; filename="${(0, _reporteexcelbuilder.nombreArchivoReporte)("pendientes-seguimiento")}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    async informeMensual(query, usuario, res) {
        const buffer = await this.service.informeMensualExcel(query.mes, actorDe(usuario), usuario.username);
        res.set({
            "Content-Type": XLSX,
            "Content-Disposition": `attachment; filename="${(0, _reporteexcelbuilder.nombreArchivoReporte)("informe-horas-efectivas")}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("pendientes"),
    (0, _decorators.MenuAccess)(_constants.MENU_PENDIENTES_SEGUIMIENTO),
    (0, _swagger.ApiOperation)({
        summary: "Pendientes de seguimiento: conteos por tipo y listado"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PendientesQueryDto === "undefined" ? Object : _dto.PendientesQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], SeguimientoReportesController.prototype, "pendientes", null);
_ts_decorate([
    (0, _common.Get)("pendientes/exportar/excel"),
    (0, _decorators.MenuAccess)(_constants.MENU_PENDIENTES_SEGUIMIENTO),
    (0, _swagger.ApiOperation)({
        summary: "Exporta a Excel los pendientes (con los filtros indicados)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PendientesQueryDto === "undefined" ? Object : _dto.PendientesQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], SeguimientoReportesController.prototype, "exportarPendientes", null);
_ts_decorate([
    (0, _common.Get)("informe-mensual/excel"),
    (0, _decorators.MenuAccess)(_constants.MENU_INFORME_HORAS_EFECTIVAS),
    (0, _swagger.ApiOperation)({
        summary: "Informe mensual de horas efectivas en Excel (solo se genera, no se envía)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.InformeMensualQueryDto === "undefined" ? Object : _dto.InformeMensualQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], SeguimientoReportesController.prototype, "informeMensual", null);
SeguimientoReportesController = _ts_decorate([
    (0, _swagger.ApiTags)("Seguimiento docente - reportes"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("seguimiento-docente"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _seguimientoreportesservice.SeguimientoReportesService === "undefined" ? Object : _seguimientoreportesservice.SeguimientoReportesService
    ])
], SeguimientoReportesController);

//# sourceMappingURL=seguimiento-reportes.controller.js.map