"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DocentesController", {
    enumerable: true,
    get: function() {
        return DocentesController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _docentesservice = require("./docentes.service");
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
let DocentesController = class DocentesController {
    async findAll(query) {
        return this.docentesService.findAll(query);
    }
    async obtenerResumen(query) {
        return this.docentesService.obtenerResumen(query);
    }
    async obtenerDetalle(id, vista) {
        return this.docentesService.obtenerDetalle(id, vista);
    }
    async findById(id) {
        return this.docentesService.findById(id);
    }
    async create(dto, user, client) {
        return this.docentesService.create(dto, user.id, client.ip);
    }
    async update(id, dto, user, client) {
        return this.docentesService.update(id, dto, user.id, client.ip);
    }
    async cesar(id, dto, user, client) {
        return this.docentesService.cesar(id, dto, user.id, client.ip);
    }
    async reactivar(id, user, client) {
        return this.docentesService.reactivar(id, user.id, client.ip);
    }
    constructor(docentesService){
        this.docentesService = docentesService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.docentes.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar docentes con paginación por cursor y filtros"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PaginatedDocentesResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.DocenteQueryDto === "undefined" ? Object : _dto.DocenteQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], DocentesController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)("resumen"),
    (0, _permisos.Permiso)("permiso.docentes.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Resumen de totales de la plana docente por estado y régimen laboral"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.DocenteQueryDto === "undefined" ? Object : _dto.DocenteQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], DocentesController.prototype, "obtenerResumen", null);
_ts_decorate([
    (0, _common.Get)(":id/detalle"),
    (0, _permisos.Permiso)("permiso.docentes.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener perfil del docente por vista (resumen, secciones, horario, historico o todo)"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Docente no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)("vista")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], DocentesController.prototype, "obtenerDetalle", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.docentes.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle completo de un docente por ID"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.DocenteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Docente no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], DocentesController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.docentes.administrar"),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Registrar docente con vinculación al padrón, cargo, cuenta y credencial de marcación"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.CreateDocenteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Datos inválidos"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "Código duplicado o persona ya docente"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateDocenteDto === "undefined" ? Object : _dto.CreateDocenteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], DocentesController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _permisos.Permiso)("permiso.docentes.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar datos de la ficha docente"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.DocenteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Fechas inválidas"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Docente no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateDocenteDto === "undefined" ? Object : _dto.UpdateDocenteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], DocentesController.prototype, "update", null);
_ts_decorate([
    (0, _common.Post)(":id/cesar"),
    (0, _permisos.Permiso)("permiso.docentes.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar cese del docente, evaluando retiro de rol o desactivación de cuenta"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Docente cesado correctamente"
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Docente ya cesado o fecha inválida"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Docente no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CesarDocenteDto === "undefined" ? Object : _dto.CesarDocenteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], DocentesController.prototype, "cesar", null);
_ts_decorate([
    (0, _common.Post)(":id/reactivar"),
    (0, _permisos.Permiso)("permiso.docentes.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Reactivar un docente cesado (la persona no debe tener ficha de estudiante vigente)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Docente reactivado"
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "El docente no está cesado"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Docente no encontrado"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "La persona tiene una ficha de estudiante vigente"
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
], DocentesController.prototype, "reactivar", null);
DocentesController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Docentes"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_DOCENTES),
    (0, _common.Controller)("docentes"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _docentesservice.DocentesService === "undefined" ? Object : _docentesservice.DocentesService
    ])
], DocentesController);

//# sourceMappingURL=docentes.controller.js.map