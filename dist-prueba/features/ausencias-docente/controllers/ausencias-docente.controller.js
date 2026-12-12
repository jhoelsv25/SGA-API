"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AusenciasDocenteController", {
    enumerable: true,
    get: function() {
        return AusenciasDocenteController;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _ausenciasdocenteservice = require("../services/ausencias-docente.service");
const _constants1 = require("../constants");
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
const OPCIONES_SUBIDA_FOTOS = {
    limits: {
        fileSize: _constants1.FOTO_TAMANO_MAXIMO_BYTES
    }
};
let AusenciasDocenteController = class AusenciasDocenteController {
    // ==========================================
    // SUPERVISOR (Director, Subdirector, Admin)
    // ==========================================
    async registrar(dto, fotos, usuario, clientInfo) {
        return this.service.registrar(dto, fotos, usuario.id, clientInfo.ip);
    }
    async corregir(id, dto, fotos, usuario, clientInfo) {
        return this.service.corregir(id, dto, fotos, usuario.id, clientInfo.ip);
    }
    async anular(id, dto, usuario, clientInfo) {
        return this.service.anular(id, dto, usuario.id, clientInfo.ip);
    }
    async obtenerHistorial(id) {
        return this.service.obtenerHistorial(id);
    }
    async listarSupervisor(query) {
        return this.service.listarSupervisor(query);
    }
    // ==========================================
    // DOCENTE (Mis ausencias y descargo)
    // ==========================================
    async misAusencias(usuario) {
        return this.service.misAusencias(usuario.personaId);
    }
    async obtenerDetalleDocente(id, usuario) {
        return this.service.obtenerDetalleDocente(id, usuario.personaId);
    }
    async presentarDescargo(id, dto, usuario, clientInfo) {
        return this.service.presentarDescargo(id, dto, usuario.personaId, usuario.id, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_AUSENCIAS_DOCENTES),
    (0, _common.UseInterceptors)((0, _platformexpress.FilesInterceptor)("fotos", 5, OPCIONES_SUBIDA_FOTOS)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar una ausencia docente en una sesión de clase"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Ausencia registrada exitosamente",
        type: _dto.MensajeAusenciaResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _common.UploadedFiles)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.RegistrarAusenciaDto === "undefined" ? Object : _dto.RegistrarAusenciaDto,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "registrar", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_AUSENCIAS_DOCENTES),
    (0, _common.UseInterceptors)((0, _platformexpress.FilesInterceptor)("fotos", 5, OPCIONES_SUBIDA_FOTOS)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Corregir una ausencia dentro de las 24 horas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Ausencia corregida exitosamente",
        type: _dto.AusenciaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.UploadedFiles)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CorregirAusenciaDto === "undefined" ? Object : _dto.CorregirAusenciaDto,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "corregir", null);
_ts_decorate([
    (0, _common.Patch)(":id/anular"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_AUSENCIAS_DOCENTES),
    (0, _swagger.ApiOperation)({
        summary: "Anular una ausencia indicando el motivo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Ausencia anulada exitosamente",
        type: _dto.AusenciaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AnularAusenciaDto === "undefined" ? Object : _dto.AnularAusenciaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "anular", null);
_ts_decorate([
    (0, _common.Get)(":id/historial"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_AUSENCIAS_DOCENTES),
    (0, _swagger.ApiOperation)({
        summary: "Historial completo de versiones de una ausencia"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Historial de versiones de la ausencia",
        type: _dto.HistorialAusenciaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "obtenerHistorial", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_AUSENCIAS_DOCENTES),
    (0, _swagger.ApiOperation)({
        summary: "Listado de ausencias para supervisores con filtros e indicadores"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Resumen de ausencias consultadas",
        type: _dto.ResumenAusenciasSupervisorResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FiltroAusenciasQueryDto === "undefined" ? Object : _dto.FiltroAusenciasQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "listarSupervisor", null);
_ts_decorate([
    (0, _common.Get)("mis-ausencias"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_AUSENCIAS),
    (0, _swagger.ApiOperation)({
        summary: "Listado de mis ausencias vigentes"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Listado de ausencias vigentes del docente autenticado",
        type: [
            _dto.AusenciaResponseDto
        ]
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "misAusencias", null);
_ts_decorate([
    (0, _common.Get)("mis-ausencias/:id"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_AUSENCIAS),
    (0, _swagger.ApiOperation)({
        summary: "Detalle de una ausencia del docente autenticado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Detalle de la ausencia del docente",
        type: _dto.AusenciaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "obtenerDetalleDocente", null);
_ts_decorate([
    (0, _common.Post)("mis-ausencias/:id/descargo"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_AUSENCIAS),
    (0, _swagger.ApiOperation)({
        summary: "Presentar descargo a una ausencia dentro del plazo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Descargo registrado exitosamente",
        type: _dto.MensajeAusenciaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.RegistrarDescargoDto === "undefined" ? Object : _dto.RegistrarDescargoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AusenciasDocenteController.prototype, "presentarDescargo", null);
AusenciasDocenteController = _ts_decorate([
    (0, _swagger.ApiTags)("Ausencias y supervisión docente"),
    (0, _common.Controller)("ausencias-docente"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _ausenciasdocenteservice.AusenciasDocenteService === "undefined" ? Object : _ausenciasdocenteservice.AusenciasDocenteService
    ])
], AusenciasDocenteController);

//# sourceMappingURL=ausencias-docente.controller.js.map