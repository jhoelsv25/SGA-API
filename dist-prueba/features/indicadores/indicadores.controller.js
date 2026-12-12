"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IndicadoresController", {
    enumerable: true,
    get: function() {
        return IndicadoresController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _decorators = require("../../common/decorators");
const _indicadoresservice = require("./indicadores.service");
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
let IndicadoresController = class IndicadoresController {
    // =========================================================================
    // 1. TABLERO DE INDICADORES (Director, Subdirector, Administrador)
    // =========================================================================
    async obtenerTablero(query) {
        return this.service.obtenerTablero(query);
    }
    // =========================================================================
    // 2. MIS INDICADORES (Docente con alcance propio)
    // =========================================================================
    async obtenerMisIndicadores(usuario, periodoId) {
        return this.service.obtenerMisIndicadores(usuario.personaId, periodoId);
    }
    // =========================================================================
    // 2b. INDICADORES DE APOYO DEL SEGUIMIENTO DOCENTE (RF-020 V2)
    // Informativos: no se congelan ni entran al pretest, postest o comparación.
    // =========================================================================
    async obtenerApoyo(query) {
        return this.service.obtenerApoyo(query);
    }
    async obtenerMisApoyo(usuario, query) {
        return this.service.obtenerMisApoyo(usuario.personaId, query);
    }
    async exportarApoyoExcel(query, usuario, clientInfo, res) {
        const { buffer, nombreArchivo } = await this.service.exportarApoyoExcel(query, usuario.id, usuario.username, clientInfo.ip);
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", `attachment; filename="${nombreArchivo}"`);
        res.send(buffer);
    }
    // =========================================================================
    // 3. PRETEST MANUAL (Director / Administrador)
    // =========================================================================
    async registrarPretest(dto, usuario, clientInfo) {
        return this.service.registrarPretest(dto, usuario.id, usuario.role, clientInfo.ip);
    }
    async listarPretests() {
        return this.service.listarPretests();
    }
    async obtenerPretestVigente(indicador) {
        return this.service.obtenerPretestVigente(indicador);
    }
    // =========================================================================
    // 4. MEDICIONES CONGELADAS DE BIMESTRE (Director / Administrador)
    // =========================================================================
    async cerrarMedicion(dto, usuario, clientInfo) {
        return this.service.cerrarMedicion(dto, usuario.id, usuario.role, clientInfo.ip);
    }
    async nuevaVersionMedicion(id, dto, usuario, clientInfo) {
        return this.service.crearNuevaVersionMedicion(id, dto, usuario.id, usuario.role, clientInfo.ip);
    }
    async obtenerMedicionPeriodo(periodoId) {
        return this.service.obtenerMedicionPeriodo(periodoId);
    }
    async obtenerHistorialMediciones(periodoId) {
        return this.service.obtenerHistorialMediciones(periodoId);
    }
    // =========================================================================
    // 5. COMPARACIÓN PRETEST VS POSTEST (Director, Subdirector, Administrador)
    // =========================================================================
    async obtenerComparacion(periodoId) {
        return this.service.obtenerComparacion(periodoId);
    }
    // =========================================================================
    // 6. PANEL GENERAL (Director, Subdirector, Administrador)
    // =========================================================================
    async obtenerPanel() {
        return this.service.obtenerPanel();
    }
    // =========================================================================
    // 7. EXPORTACIÓN DE EVIDENCIA (Director, Subdirector, Administrador)
    // =========================================================================
    async exportarExcel(query, usuario, clientInfo, res) {
        const { buffer, nombreArchivo } = await this.service.exportarExcel(query, usuario.id, usuario.username, clientInfo.ip);
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", `attachment; filename="${nombreArchivo}"`);
        res.send(buffer);
    }
    async exportarPdf(query, usuario, clientInfo, res) {
        const { buffer, nombreArchivo } = await this.service.exportarPdf(query, usuario.id, usuario.username, clientInfo.ip);
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `inline; filename="${nombreArchivo}"`);
        res.send(buffer);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("tablero"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Consultar tablero general con CSP, ISA e IGM con filtros (HU1)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.TableroIndicadoresResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FiltroIndicadoresQueryDto === "undefined" ? Object : _dto.FiltroIndicadoresQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerTablero", null);
_ts_decorate([
    (0, _common.Get)("mis-indicadores"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_MIS_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Consultar mis indicadores propios (CSP e IGM) por curso (HU1)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MisIndicadoresDocenteResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Query)("periodoId")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerMisIndicadores", null);
_ts_decorate([
    (0, _common.Get)("apoyo"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Indicadores de apoyo con ranking de docentes y evolución por bimestre (RF-020 V2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.IndicadoresApoyoResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FiltroApoyoQueryDto === "undefined" ? Object : _dto.FiltroApoyoQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerApoyo", null);
_ts_decorate([
    (0, _common.Get)("apoyo/mis-indicadores"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_MIS_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Mis indicadores de apoyo, sin ranking ni datos de otros (RF-020 V2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.IndicadoresApoyoResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.FiltroApoyoQueryDto === "undefined" ? Object : _dto.FiltroApoyoQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerMisApoyo", null);
_ts_decorate([
    (0, _common.Get)("apoyo/exportar/excel"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Exportar los indicadores de apoyo a Excel con detalle (RF-020 V2)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_param(3, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FiltroApoyoQueryDto === "undefined" ? Object : _dto.FiltroApoyoQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "exportarApoyoExcel", null);
_ts_decorate([
    (0, _common.Post)("pretest"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Registrar pretest manual de un indicador con fuente obligatoria (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MensajeIndicadoresResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.RegistrarPretestDto === "undefined" ? Object : _dto.RegistrarPretestDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "registrarPretest", null);
_ts_decorate([
    (0, _common.Get)("pretest"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Listar todos los pretests registrados históricamente (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.PretestResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "listarPretests", null);
_ts_decorate([
    (0, _common.Get)("pretest/:indicador/vigente"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Obtener el pretest vigente de un indicador (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PretestResponseDto
    }),
    _ts_param(0, (0, _common.Param)("indicador")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Indicador === "undefined" ? Object : Indicador
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerPretestVigente", null);
_ts_decorate([
    (0, _common.Post)("mediciones/cerrar"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar medición de un bimestre y congelar postest (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MensajeIndicadoresResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CerrarMedicionDto === "undefined" ? Object : _dto.CerrarMedicionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "cerrarMedicion", null);
_ts_decorate([
    (0, _common.Post)("mediciones/:id/nueva-version"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Crear nueva versión de la medición cerrada con motivo obligatorio (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MensajeIndicadoresResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.NuevaVersionMedicionDto === "undefined" ? Object : _dto.NuevaVersionMedicionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "nuevaVersionMedicion", null);
_ts_decorate([
    (0, _common.Get)("mediciones/periodo/:periodoId"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Consultar la medición congelada vigente de un período (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MedicionBimestreResponseDto
    }),
    _ts_param(0, (0, _common.Param)("periodoId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerMedicionPeriodo", null);
_ts_decorate([
    (0, _common.Get)("mediciones/periodo/:periodoId/historial"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Consultar historial de versiones de la medición de un período (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.HistorialMedicionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("periodoId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerHistorialMediciones", null);
_ts_decorate([
    (0, _common.Get)("comparacion/periodo/:periodoId"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Comparación pretest vs postest con variación en pp y evolución (HU2)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ComparacionBimestreResponseDto
    }),
    _ts_param(0, (0, _common.Param)("periodoId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerComparacion", null);
_ts_decorate([
    (0, _common.Get)("panel"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Panel general con asistencia, tardanzas, sesiones y libretas del día (HU4)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PanelGeneralResponseDto
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "obtenerPanel", null);
_ts_decorate([
    (0, _common.Get)("exportar/excel"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Exportar evidencia en datos crudos a hoja de cálculo Excel (HU3)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_param(3, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ExportarIndicadoresQueryDto === "undefined" ? Object : _dto.ExportarIndicadoresQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "exportarExcel", null);
_ts_decorate([
    (0, _common.Get)("exportar/pdf"),
    (0, _decorators.MenuAccess)(_menurutasconstants.MENU_INDICADORES),
    (0, _swagger.ApiOperation)({
        summary: "Exportar informe formal de indicadores en PDF con gráfico de barras (HU3)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_param(3, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ExportarIndicadoresQueryDto === "undefined" ? Object : _dto.ExportarIndicadoresQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], IndicadoresController.prototype, "exportarPdf", null);
IndicadoresController = _ts_decorate([
    (0, _swagger.ApiTags)("Indicadores de la Tesis y Panel"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("indicadores"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _indicadoresservice.IndicadoresService === "undefined" ? Object : _indicadoresservice.IndicadoresService
    ])
], IndicadoresController);

//# sourceMappingURL=indicadores.controller.js.map