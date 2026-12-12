"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CursosController", {
    enumerable: true,
    get: function() {
        return CursosController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _cursosservice = require("./cursos.service");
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
let CursosController = class CursosController {
    async findAll(filter) {
        return this.service.findAll(filter);
    }
    async findById(id) {
        return this.service.findById(id);
    }
    async create(dto, user, clientInfo) {
        return this.service.create(dto, user.id, clientInfo.ip);
    }
    async update(id, dto, user, clientInfo) {
        return this.service.update(id, dto, user.id, clientInfo.ip);
    }
    async deactivate(id, user, clientInfo) {
        return this.service.desactivar(id, user.id, clientInfo.ip);
    }
    async reactivate(id, user, clientInfo) {
        return this.service.reactivar(id, user.id, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.cursos.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar catálogo de cursos (con filtros de estado, área y búsqueda)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Catálogo de cursos",
        type: [
            _dto.CursoResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FilterCursoDto === "undefined" ? Object : _dto.FilterCursoDto
    ]),
    _ts_metadata("design:returntype", Promise)
], CursosController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.cursos.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de un curso por ID"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del curso"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Detalle del curso",
        type: _dto.CursoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CursosController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.cursos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar una nueva asignatura en el catálogo (Solo Administrador)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Curso registrado exitosamente",
        type: _dto.CursoResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateCursoDto === "undefined" ? Object : _dto.CreateCursoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CursosController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _permisos.Permiso)("permiso.cursos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Modificar datos de un curso (Solo Administrador)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del curso"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Curso modificado exitosamente",
        type: _dto.CursoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateCursoDto === "undefined" ? Object : _dto.UpdateCursoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CursosController.prototype, "update", null);
_ts_decorate([
    (0, _common.Patch)(":id/desactivar"),
    (0, _permisos.Permiso)("permiso.cursos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Desactivar un curso del catálogo si no está en uso (Solo Administrador)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del curso"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Curso desactivado correctamente",
        type: _dto.CursoResponseDto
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
], CursosController.prototype, "deactivate", null);
_ts_decorate([
    (0, _common.Patch)(":id/reactivar"),
    (0, _permisos.Permiso)("permiso.cursos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Reactivar un curso inactivo en el catálogo (Solo Administrador)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del curso"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Curso reactivado exitosamente",
        type: _dto.CursoResponseDto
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
], CursosController.prototype, "reactivate", null);
CursosController = _ts_decorate([
    (0, _swagger.ApiTags)("Cursos"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_CURRICULO),
    (0, _common.Controller)("cursos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _cursosservice.CursosService === "undefined" ? Object : _cursosservice.CursosService
    ])
], CursosController);

//# sourceMappingURL=cursos.controller.js.map