"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargaAcademicaController", {
    enumerable: true,
    get: function() {
        return CargaAcademicaController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../common/anio-lectivo");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _cargaacademicaservice = require("./carga-academica.service");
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
let CargaAcademicaController = class CargaAcademicaController {
    async findBySeccion(seccionId) {
        return this.service.findBySeccion(seccionId);
    }
    async asignarDocente(id, dto, usuario, clientInfo) {
        return this.service.asignarDocente(id, dto, usuario.id, clientInfo.ip);
    }
    async findByDocente(docenteId) {
        return this.service.findByDocente(docenteId);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("secciones/:seccionId/carga"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar la carga académica completa de una sección"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección a consultar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Carga académica de la sección con docentes y horas pedagógicas",
        type: _dto.CargaSeccionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CargaAcademicaController.prototype, "findBySeccion", null);
_ts_decorate([
    (0, _common.Patch)("carga-academica/:id/docente"),
    (0, _decorators.MenuAccess)(_constants.MENU_SECCIONES),
    (0, _swagger.ApiOperation)({
        summary: "Asignar o desasignar docente a un curso de la sección"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del curso_seccion"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Docente asignado exitosamente y carga horaria recalculada",
        type: _dto.AsignarDocenteResultadoDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Solo se pueden asignar docentes activos"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "El docente supera su jornada laboral (requiere confirmación)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AsignarDocenteDto === "undefined" ? Object : _dto.AsignarDocenteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CargaAcademicaController.prototype, "asignarDocente", null);
_ts_decorate([
    (0, _common.Get)("carga-academica/docente/:docenteId"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar la carga horaria y cursos asignados a un docente"
    }),
    (0, _swagger.ApiParam)({
        name: "docenteId",
        description: "UUID del docente a consultar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Detalle de cursos y horas asignadas frente a su jornada laboral",
        type: _dto.CargaDocenteDetalleDto
    }),
    _ts_param(0, (0, _common.Param)("docenteId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CargaAcademicaController.prototype, "findByDocente", null);
CargaAcademicaController = _ts_decorate([
    (0, _swagger.ApiTags)("Carga Académica"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso."
    }),
    (0, _common.Controller)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _cargaacademicaservice.CargaAcademicaService === "undefined" ? Object : _cargaacademicaservice.CargaAcademicaService
    ])
], CargaAcademicaController);

//# sourceMappingURL=carga-academica.controller.js.map