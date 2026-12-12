"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaUgelController", {
    enumerable: true,
    get: function() {
        return AsistenciaUgelController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _asistenciaugelservice = require("./asistencia-ugel.service");
const _dto = require("./dto");
const _anexosexcelutil = require("./utils/anexos-excel.util");
const _anexospdfutil = require("./utils/anexos-pdf.util");
const _bimestreabiertoguard = require("../cierre-bimestre/bimestre-abierto.guard");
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
let AsistenciaUgelController = class AsistenciaUgelController {
    reporte(query) {
        return this.service.reporte(query.mes);
    }
    async excel(query, res) {
        const buffer = await (0, _anexosexcelutil.generarAnexosExcel)(await this.service.reporte(query.mes));
        res.set({
            "Content-Type": XLSX,
            "Content-Disposition": `attachment; filename="asistencia-ugel-${query.mes}.xlsx"`
        });
        return new _common.StreamableFile(buffer);
    }
    async pdf(query, res) {
        const buffer = await (0, _anexospdfutil.generarAnexosPdf)(await this.service.reporte(query.mes));
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="asistencia-ugel-${query.mes}.pdf"`
        });
        return new _common.StreamableFile(buffer);
    }
    personas(query) {
        return this.service.personas(query.mes);
    }
    novedades(query) {
        return this.service.listarNovedades(query.mes);
    }
    registrar(dto, usuario, cliente) {
        return this.service.registrarNovedad(dto, usuario.id, cliente.ip);
    }
    anular(id, dto, usuario, cliente) {
        return this.service.anularNovedad(id, dto.motivo, usuario.id, cliente.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("reporte"),
    (0, _swagger.ApiOperation)({
        summary: "Vista previa de los Anexos 03 y 04 de un mes, con avisos de revisión"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MesQueryDto === "undefined" ? Object : _dto.MesQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AsistenciaUgelController.prototype, "reporte", null);
_ts_decorate([
    (0, _common.Get)("reporte/documento.xlsx"),
    (0, _swagger.ApiOperation)({
        summary: "Anexos 03 y 04 en Excel (editable)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MesQueryDto === "undefined" ? Object : _dto.MesQueryDto,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaUgelController.prototype, "excel", null);
_ts_decorate([
    (0, _common.Get)("reporte/documento.pdf"),
    (0, _swagger.ApiOperation)({
        summary: "Anexos 03 y 04 en PDF para firma del director"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MesQueryDto === "undefined" ? Object : _dto.MesQueryDto,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaUgelController.prototype, "pdf", null);
_ts_decorate([
    (0, _common.Get)("personas"),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MesQueryDto === "undefined" ? Object : _dto.MesQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AsistenciaUgelController.prototype, "personas", null);
_ts_decorate([
    (0, _common.Get)("novedades"),
    (0, _swagger.ApiOperation)({
        summary: "Licencias, permisos, vacaciones, huelgas y omisiones justificadas"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MesQueryDto === "undefined" ? Object : _dto.MesQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AsistenciaUgelController.prototype, "novedades", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        desde: "fechaDesde",
        hasta: "fechaHasta"
    }),
    (0, _common.Post)("novedades"),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CrearNovedadDto === "undefined" ? Object : _dto.CrearNovedadDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], AsistenciaUgelController.prototype, "registrar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "novedad",
        param: "id"
    }),
    (0, _common.Patch)("novedades/:id/anular"),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AnularNovedadDto === "undefined" ? Object : _dto.AnularNovedadDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], AsistenciaUgelController.prototype, "anular", null);
AsistenciaUgelController = _ts_decorate([
    (0, _swagger.ApiTags)("Reporte de asistencia a la UGEL"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MARCACIONES_HOY),
    (0, _common.Controller)("asistencia-ugel"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _asistenciaugelservice.AsistenciaUgelService === "undefined" ? Object : _asistenciaugelservice.AsistenciaUgelService
    ])
], AsistenciaUgelController);

//# sourceMappingURL=asistencia-ugel.controller.js.map