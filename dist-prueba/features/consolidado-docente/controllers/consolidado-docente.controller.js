"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConsolidadoDocenteController", {
    enumerable: true,
    get: function() {
        return ConsolidadoDocenteController;
    }
});
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _consolidadodocenteservice = require("../services/consolidado-docente.service");
const _dto = require("../dto");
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
function actorDe(usuario) {
    return {
        id: usuario.id,
        roleId: usuario.roleId,
        role: usuario.role,
        personaId: usuario.personaId
    };
}
let ConsolidadoDocenteController = class ConsolidadoDocenteController {
    generar(dto, usuario) {
        return this.service.generarConsolidados(dto, actorDe(usuario));
    }
    listar(dto, usuario) {
        return this.service.listarConsolidadosPeriodo(dto, actorDe(usuario));
    }
    async exportarExcel(periodoId, usuario, res) {
        const buffer = await this.service.exportarExcel(periodoId, actorDe(usuario), usuario.username);
        res.set({
            "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "Content-Disposition": `attachment; filename="${(0, _reporteexcelbuilder.nombreArchivoReporte)("consolidado-docente")}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    miSeguimiento(periodoId, usuario) {
        return this.service.obtenerMiSeguimiento(periodoId, actorDe(usuario));
    }
    obtenerPorId(id, usuario) {
        return this.service.obtenerDetalle(id, actorDe(usuario));
    }
    historial(id, usuario) {
        return this.service.historialVersiones(id, actorDe(usuario));
    }
    async descargarFicha(id, usuario, res) {
        const buffer = await this.service.descargarFichaPdf(id, actorDe(usuario));
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="ficha-seguimiento-${id}.pdf"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    registrarDecision(id, dto, usuario) {
        return this.service.registrarDecision(id, dto, actorDe(usuario));
    }
    reabrir(id, usuario) {
        return this.service.reabrirConsolidado(id, actorDe(usuario));
    }
    cerrar(id, dto, usuario) {
        return this.service.cerrarConsolidado(id, dto, actorDe(usuario));
    }
    solicitarRevision(id, dto, usuario) {
        return this.service.solicitarRevision(id, dto, actorDe(usuario));
    }
    resolverSolicitud(solicitudId, dto, usuario) {
        return this.service.resolverSolicitud(solicitudId, dto, actorDe(usuario));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Post)("generar"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.GenerarConsolidadoDto === "undefined" ? Object : _dto.GenerarConsolidadoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "generar", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ConsolidadoQueryDto === "undefined" ? Object : _dto.ConsolidadoQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Get)("exportar/excel"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Query)("periodoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ConsolidadoDocenteController.prototype, "exportarExcel", null);
_ts_decorate([
    (0, _common.Get)("mi-seguimiento"),
    (0, _decorators.MenuAccess)(_constants.MENU_MI_SEGUIMIENTO),
    _ts_param(0, (0, _common.Query)("periodoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "miSeguimiento", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "obtenerPorId", null);
_ts_decorate([
    (0, _common.Get)(":id/historial"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "historial", null);
_ts_decorate([
    (0, _common.Get)(":id/ficha-pdf"),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ConsolidadoDocenteController.prototype, "descargarFicha", null);
_ts_decorate([
    (0, _common.Patch)(":id/decision"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActualizarDecisionDto === "undefined" ? Object : _dto.ActualizarDecisionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "registrarDecision", null);
_ts_decorate([
    (0, _common.Post)(":id/reabrir"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "reabrir", null);
_ts_decorate([
    (0, _common.Post)(":id/cerrar"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CerrarConsolidadoDto === "undefined" ? Object : _dto.CerrarConsolidadoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "cerrar", null);
_ts_decorate([
    (0, _common.Post)(":id/solicitudes"),
    (0, _decorators.MenuAccess)(_constants.MENU_MI_SEGUIMIENTO),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.SolicitarRevisionDto === "undefined" ? Object : _dto.SolicitarRevisionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "solicitarRevision", null);
_ts_decorate([
    (0, _common.Patch)("solicitudes/:solicitudId/resolver"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    _ts_param(0, (0, _common.Param)("solicitudId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ResolverSolicitudRevisionDto === "undefined" ? Object : _dto.ResolverSolicitudRevisionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ConsolidadoDocenteController.prototype, "resolverSolicitud", null);
ConsolidadoDocenteController = _ts_decorate([
    (0, _swagger.ApiTags)("Consolidados Docentes"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("consolidados-docente"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _consolidadodocenteservice.ConsolidadoDocenteService === "undefined" ? Object : _consolidadodocenteservice.ConsolidadoDocenteService
    ])
], ConsolidadoDocenteController);

//# sourceMappingURL=consolidado-docente.controller.js.map