"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaClaseController", {
    enumerable: true,
    get: function() {
        return AsistenciaClaseController;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _asistenciaclaseservice = require("./asistencia-clase.service");
const _dto = require("./dto");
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
let AsistenciaClaseController = class AsistenciaClaseController {
    async listaDeSesion(sesionId, usuario) {
        return this.service.listaDeSesion(sesionId, usuario);
    }
    async guardar(sesionId, dto, usuario, clientInfo) {
        return this.service.guardar(sesionId, dto, usuario, clientInfo.ip);
    }
    async justificarFalta(id, dto, usuario, clientInfo) {
        return this.service.justificarFalta(id, dto, usuario, clientInfo.ip);
    }
    async misEstudiantes(usuario) {
        return this.service.misEstudiantes(usuario);
    }
    async misSecciones(usuario) {
        return this.service.misSecciones(usuario);
    }
    async consultarEstudiante(estudianteId, query, usuario) {
        return this.service.consultarEstudiante(estudianteId, query, usuario);
    }
    async consultarSeccion(seccionId, query, usuario) {
        return this.service.consultarSeccion(seccionId, query, usuario);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("sesiones/:sesionId"),
    (0, _swagger.ApiOperation)({
        summary: "Lista de asistencia de una sesión (todos presentes por defecto)"
    }),
    (0, _swagger.ApiParam)({
        name: "sesionId",
        description: "UUID de la sesión de clase"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ListaAsistenciaSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("sesionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaClaseController.prototype, "listaDeSesion", null);
_ts_decorate([
    (0, _common.Put)("sesiones/:sesionId"),
    (0, _decorators.MenuAccess)(_constants.MENU_ASISTENCIA_CLASE),
    (0, _swagger.ApiOperation)({
        summary: "Guardar o corregir la asistencia de una sesión (solo excepciones)"
    }),
    (0, _swagger.ApiParam)({
        name: "sesionId",
        description: "UUID de la sesión de clase"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.GuardarAsistenciaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("sesionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.GuardarAsistenciaDto === "undefined" ? Object : _dto.GuardarAsistenciaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaClaseController.prototype, "guardar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "asistencia",
        param: "id"
    }),
    (0, _common.Patch)(":id/justificar"),
    (0, _swagger.ApiOperation)({
        summary: "Justificar una falta (Secretaria o tutor de la sección)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del registro de asistencia"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.JustificarFaltaDto === "undefined" ? Object : _dto.JustificarFaltaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaClaseController.prototype, "justificarFalta", null);
_ts_decorate([
    (0, _common.Get)("mis-estudiantes"),
    (0, _swagger.ApiOperation)({
        summary: "Estudiantes cuya asistencia puedo consultar (propio o hijos)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.EstudianteVinculadoAsistenciaDto
        ]
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaClaseController.prototype, "misEstudiantes", null);
_ts_decorate([
    (0, _common.Get)("mis-secciones"),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso."
    }),
    (0, _swagger.ApiOperation)({
        summary: "Secciones cuya asistencia puedo consultar (tutor o directivos)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.SeccionConsultableDto
        ]
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaClaseController.prototype, "misSecciones", null);
_ts_decorate([
    (0, _common.Get)("estudiantes/:estudianteId"),
    (0, _swagger.ApiOperation)({
        summary: "Asistencia al colegio y por curso de un estudiante"
    }),
    (0, _swagger.ApiParam)({
        name: "estudianteId",
        description: "UUID del estudiante"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AsistenciaEstudianteResponseDto
    }),
    _ts_param(0, (0, _common.Param)("estudianteId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ConsultaAsistenciaQueryDto === "undefined" ? Object : _dto.ConsultaAsistenciaQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaClaseController.prototype, "consultarEstudiante", null);
_ts_decorate([
    (0, _common.Get)("secciones/:seccionId"),
    (0, _swagger.ApiOperation)({
        summary: "Asistencia de la sección completa (tutor y directivos)"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AsistenciaSeccionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ConsultaAsistenciaQueryDto === "undefined" ? Object : _dto.ConsultaAsistenciaQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AsistenciaClaseController.prototype, "consultarSeccion", null);
AsistenciaClaseController = _ts_decorate([
    (0, _swagger.ApiTags)("Asistencia en clase"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("asistencia-clase"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _asistenciaclaseservice.AsistenciaClaseService === "undefined" ? Object : _asistenciaclaseservice.AsistenciaClaseService
    ])
], AsistenciaClaseController);

//# sourceMappingURL=asistencia-clase.controller.js.map