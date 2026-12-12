"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApoderadosController", {
    enumerable: true,
    get: function() {
        return ApoderadosController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _apoderadosservice = require("./apoderados.service");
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
let ApoderadosController = class ApoderadosController {
    async findAll(query) {
        return this.apoderadosService.findAll(query);
    }
    async obtenerResumen(query) {
        return this.apoderadosService.obtenerResumen(query);
    }
    async misEstudiantes(usuario) {
        return this.apoderadosService.findMisEstudiantes(usuario.personaId);
    }
    async findByEstudianteId(estudianteId) {
        return this.apoderadosService.findByEstudianteId(estudianteId);
    }
    async findById(id) {
        return this.apoderadosService.findById(id);
    }
    async create(dto, user, clientInfo) {
        return this.apoderadosService.create(dto, user.id, clientInfo.ip);
    }
    async update(id, dto, user, clientInfo) {
        return this.apoderadosService.update(id, dto, user.id, clientInfo.ip);
    }
    async delete(id, user, clientInfo) {
        return this.apoderadosService.delete(id, user.id, clientInfo.ip);
    }
    async vincular(dto, user, clientInfo) {
        return this.apoderadosService.vincularEstudiante(dto, user.id, clientInfo.ip);
    }
    async desvincular(estudianteId, apoderadoId, user, clientInfo) {
        return this.apoderadosService.desvincularEstudiante(estudianteId, apoderadoId, user.id, clientInfo.ip);
    }
    constructor(apoderadosService){
        this.apoderadosService = apoderadosService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.apoderados.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar apoderados con paginación por cursor y filtros"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PaginatedApoderadosResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ApoderadoQueryDto === "undefined" ? Object : _dto.ApoderadoQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)("resumen"),
    (0, _permisos.Permiso)("permiso.apoderados.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Resumen de totales del padrón de apoderados"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ApoderadoQueryDto === "undefined" ? Object : _dto.ApoderadoQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "obtenerResumen", null);
_ts_decorate([
    (0, _common.Get)("mis-estudiantes"),
    (0, _permisos.Permiso)("permiso.apoderados.mis_estudiantes"),
    (0, _swagger.ApiOperation)({
        summary: "Listar los estudiantes vinculados al apoderado autenticado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.EstudianteDelApoderadoResponseDto
        ]
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "misEstudiantes", null);
_ts_decorate([
    (0, _common.Get)("estudiante/:estudianteId"),
    (0, _permisos.Permiso)("permiso.apoderados.de_estudiante"),
    (0, _swagger.ApiOperation)({
        summary: "Listar apoderados vinculados a un estudiante específico"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.ApoderadoResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Param)("estudianteId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "findByEstudianteId", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.apoderados.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle completo de un apoderado por ID"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ApoderadoResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Apoderado no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.apoderados.editar"),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Registrar apoderado con vinculación al padrón, cargo, cuenta y vínculo escolar opcional"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.CreateApoderadoResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "La persona ya cuenta con ficha de apoderado"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateApoderadoDto === "undefined" ? Object : _dto.CreateApoderadoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _permisos.Permiso)("permiso.apoderados.editar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar datos laborales o de instrucción del apoderado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ApoderadoResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Apoderado no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateApoderadoDto === "undefined" ? Object : _dto.UpdateApoderadoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "update", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _permisos.Permiso)("permiso.apoderados.eliminar"),
    (0, _swagger.ApiOperation)({
        summary: "Dar de baja una ficha de apoderado (soft delete)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Apoderado eliminado correctamente"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Apoderado no encontrado"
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
], ApoderadosController.prototype, "delete", null);
_ts_decorate([
    (0, _common.Post)("vincular"),
    (0, _permisos.Permiso)("permiso.apoderados.editar"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Vincular o actualizar parentesco entre un estudiante y apoderado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.VinculoFamiliarResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.VincularEstudianteApoderadoDto === "undefined" ? Object : _dto.VincularEstudianteApoderadoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "vincular", null);
_ts_decorate([
    (0, _common.Delete)("desvincular/:estudianteId/:apoderadoId"),
    (0, _permisos.Permiso)("permiso.apoderados.editar"),
    (0, _swagger.ApiOperation)({
        summary: "Desvincular a un apoderado de un estudiante"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Vínculo familiar retirado correctamente"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Vínculo no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("estudianteId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("apoderadoId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], ApoderadosController.prototype, "desvincular", null);
ApoderadosController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Apoderados"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_APODERADOS),
    (0, _common.Controller)("apoderados"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _apoderadosservice.ApoderadosService === "undefined" ? Object : _apoderadosservice.ApoderadosService
    ])
], ApoderadosController);

//# sourceMappingURL=apoderados.controller.js.map