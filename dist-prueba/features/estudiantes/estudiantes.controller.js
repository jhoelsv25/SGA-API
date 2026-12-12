"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstudiantesController", {
    enumerable: true,
    get: function() {
        return EstudiantesController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _throttler = require("@nestjs/throttler");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _bajafichadto = require("../personas/dto/baja-ficha.dto");
const _estudiantesservice = require("./estudiantes.service");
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
let EstudiantesController = class EstudiantesController {
    async findAll(query) {
        return this.estudiantesService.findAll(query);
    }
    async obtenerResumen(query) {
        return this.estudiantesService.obtenerResumen(query);
    }
    async findById(id) {
        return this.estudiantesService.findById(id);
    }
    async leerDocumentoOcr(archivo, user, client) {
        return this.estudiantesService.extraerDatosDocumentoOcr(archivo, user.id, client.ip);
    }
    async create(dto, user, client) {
        return this.estudiantesService.create(dto, user.id, client.ip);
    }
    async update(id, dto, user, client) {
        return this.estudiantesService.update(id, dto, user.id, client.ip);
    }
    async delete(id, user, client) {
        return this.estudiantesService.delete(id, user.id, client.ip);
    }
    async darDeBaja(id, dto, user, client) {
        return this.estudiantesService.darDeBaja(id, dto, user.id, client.ip);
    }
    async reactivar(id, user, client) {
        return this.estudiantesService.reactivar(id, user.id, client.ip);
    }
    constructor(estudiantesService){
        this.estudiantesService = estudiantesService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.estudiantes.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar estudiantes con paginación por cursor y filtros"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PaginatedEstudiantesResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.EstudianteQueryDto === "undefined" ? Object : _dto.EstudianteQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)("resumen"),
    (0, _permisos.Permiso)("permiso.estudiantes.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Resumen de totales del padrón de estudiantes por estado"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.EstudianteQueryDto === "undefined" ? Object : _dto.EstudianteQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "obtenerResumen", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.estudiantes.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle completo de un estudiante por ID"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EstudianteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Estudiante no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)("ocr-documento"),
    (0, _permisos.Permiso)("permiso.estudiantes.editar"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _throttler.Throttle)({
        long: {
            limit: 10,
            ttl: 60000
        }
    }),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", {
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    })),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Extraer datos de DNI o ficha de estudiante desde imagen/PDF usando OCR"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.OcrDocumentoEstudianteResponseDto
    }),
    _ts_param(0, (0, _common.UploadedFile)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "leerDocumentoOcr", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.estudiantes.editar"),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Registrar estudiante con vinculación al padrón, cargo, cuenta y credencial de marcación"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.CreateEstudianteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Datos inválidos"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "Código SIAGIE duplicado o persona ya estudiante"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateEstudianteDto === "undefined" ? Object : _dto.CreateEstudianteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _permisos.Permiso)("permiso.estudiantes.editar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar datos de la ficha médica o escolar del estudiante"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EstudianteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Datos inválidos"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Estudiante no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateEstudianteDto === "undefined" ? Object : _dto.UpdateEstudianteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "update", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _permisos.Permiso)("permiso.estudiantes.eliminar"),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar lógicamente la ficha del estudiante"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Estudiante eliminado correctamente"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Estudiante no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "delete", null);
_ts_decorate([
    (0, _common.Post)(":id/baja"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _permisos.Permiso)("permiso.estudiantes.editar"),
    (0, _swagger.ApiOperation)({
        summary: "Dar de baja la ficha del estudiante (retirado). Se bloquea si tiene matrícula activa"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Ficha dada de baja"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Estudiante no encontrado"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "Tiene una matrícula activa (FICHA_CON_DEPENDENCIAS)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _bajafichadto.DarBajaFichaActualDto === "undefined" ? Object : _bajafichadto.DarBajaFichaActualDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "darDeBaja", null);
_ts_decorate([
    (0, _common.Post)(":id/reactivar"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _permisos.Permiso)("permiso.estudiantes.editar"),
    (0, _swagger.ApiOperation)({
        summary: "Reactivar un estudiante retirado o trasladado (sin ficha de docente vigente)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Ficha reactivada"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Estudiante no encontrado"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "La persona tiene una ficha de docente vigente"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EstudiantesController.prototype, "reactivar", null);
EstudiantesController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Estudiantes"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_ESTUDIANTES),
    (0, _common.Controller)("estudiantes"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _estudiantesservice.EstudiantesService === "undefined" ? Object : _estudiantesservice.EstudiantesService
    ])
], EstudiantesController);

//# sourceMappingURL=estudiantes.controller.js.map