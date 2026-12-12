"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConductaController", {
    enumerable: true,
    get: function() {
        return ConductaController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../../common/decorators");
const _conductaservice = require("../services/conducta.service");
const _dto = require("../dto");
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
let ConductaController = class ConductaController {
    async registrarIncidencia(user, dto, ip) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.registrarIncidencia(dto, userContext, ip);
    }
    async listarIncidencias(user, query) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.listarIncidencias(query, userContext);
    }
    async corregirIncidencia(user, id, dto, ip) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.corregirIncidencia(id, dto, userContext, ip);
    }
    async anularIncidencia(user, id, dto, ip) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.anularIncidencia(id, dto, userContext, ip);
    }
    async registrarObservacion(user, dto, ip) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.registrarObservacion(dto, userContext, ip);
    }
    async listarObservaciones(user, query) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.listarObservaciones(query, userContext);
    }
    async obtenerObservacionPorId(user, id) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.obtenerObservacionPorId(id, userContext);
    }
    async obtenerResumenConducta(user, matriculaId) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.conductaService.obtenerResumenConducta(matriculaId, userContext);
    }
    constructor(conductaService){
        this.conductaService = conductaService;
    }
};
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        desde: "fecha",
        hoySiFalta: true
    }),
    (0, _common.Post)("incidencias"),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Registrar incidencia de conducta (mérito o falta)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Incidencia registrada exitosamente."
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.Ip)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.CrearIncidenciaDto === "undefined" ? Object : _dto.CrearIncidenciaDto,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "registrarIncidencia", null);
_ts_decorate([
    (0, _common.Get)("incidencias"),
    (0, _swagger.ApiOperation)({
        summary: "Listar incidencias de conducta con filtros y paginación por cursor"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.QueryIncidenciasDto === "undefined" ? Object : _dto.QueryIncidenciasDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "listarIncidencias", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "incidencia",
        param: "id"
    }),
    (0, _common.Patch)("incidencias/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Corregir incidencia dentro del plazo de 24 horas"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _common.Ip)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String,
        typeof _dto.ActualizarIncidenciaDto === "undefined" ? Object : _dto.ActualizarIncidenciaDto,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "corregirIncidencia", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "incidencia",
        param: "id"
    }),
    (0, _common.Post)("incidencias/:id/anular"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Anular una incidencia con motivo obligatorio"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _common.Ip)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String,
        typeof _dto.AnularIncidenciaDto === "undefined" ? Object : _dto.AnularIncidenciaDto,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "anularIncidencia", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        desde: "fecha",
        hoySiFalta: true
    }),
    (0, _common.Post)("observaciones"),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Registrar observación tutorial o psicopedagógica"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Observación registrada exitosamente."
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.Ip)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.CrearObservacionDto === "undefined" ? Object : _dto.CrearObservacionDto,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "registrarObservacion", null);
_ts_decorate([
    (0, _common.Get)("observaciones"),
    (0, _swagger.ApiOperation)({
        summary: "Listar observaciones de estudiantes con filtros y paginación por cursor"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.QueryObservacionesDto === "undefined" ? Object : _dto.QueryObservacionesDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "listarObservaciones", null);
_ts_decorate([
    (0, _common.Get)("observaciones/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de observación con filtro de confidencialidad"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "obtenerObservacionPorId", null);
_ts_decorate([
    (0, _common.Get)("resumen/estudiante/:matriculaId"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener resumen y desglose de conducta por bimestre del estudiante"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("matriculaId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ConductaController.prototype, "obtenerResumenConducta", null);
ConductaController = _ts_decorate([
    (0, _swagger.ApiTags)("Convivencia - Conducta y Observaciones del Estudiante"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("conducta"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _conductaservice.ConductaService === "undefined" ? Object : _conductaservice.ConductaService
    ])
], ConductaController);

//# sourceMappingURL=conducta.controller.js.map