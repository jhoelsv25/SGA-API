"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ComunicadosController", {
    enumerable: true,
    get: function() {
        return ComunicadosController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../../common/decorators");
const _comunicadosservice = require("../services/comunicados.service");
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
let ComunicadosController = class ComunicadosController {
    async listar(user, query) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.comunicadosService.listar(userContext, query);
    }
    async crear(user, dto, ip) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.comunicadosService.crear(dto, userContext, ip);
    }
    async obtenerPorId(user, id) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.comunicadosService.obtenerPorId(id, userContext);
    }
    async publicar(user, id, ip) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.comunicadosService.publicar(id, userContext, ip);
    }
    async archivar(user, id, ip) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.comunicadosService.archivar(id, userContext, ip);
    }
    async obtenerAvanceLectura(user, id) {
        const userContext = {
            id: user.id,
            rol: user.role
        };
        return this.comunicadosService.obtenerAvanceLectura(id, userContext);
    }
    constructor(comunicadosService){
        this.comunicadosService = comunicadosService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar comunicados con filtros y paginación por cursor"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PaginatedComunicadosResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.ComunicadoQueryDto === "undefined" ? Object : _dto.ComunicadoQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], ComunicadosController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Redactar un comunicado institucional (borrador o publicación directa)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Comunicado creado o publicado con éxito"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.Ip)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.CrearComunicadoDto === "undefined" ? Object : _dto.CrearComunicadoDto,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ComunicadosController.prototype, "crear", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de un comunicado y registrar automáticamente la lectura"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Detalle del comunicado"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ComunicadosController.prototype, "obtenerPorId", null);
_ts_decorate([
    (0, _common.Post)(":id/publicar"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Publicar un comunicado en estado borrador y despachar notificaciones"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Comunicado publicado y notificaciones encoladas"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Ip)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ComunicadosController.prototype, "publicar", null);
_ts_decorate([
    (0, _common.Post)(":id/archivar"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Archivar un comunicado publicado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Comunicado archivado"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Ip)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ComunicadosController.prototype, "archivar", null);
_ts_decorate([
    (0, _common.Get)(":id/avance"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar el avance de lectura y lista de destinatarios"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AvanceLecturaResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ComunicadosController.prototype, "obtenerAvanceLectura", null);
ComunicadosController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunicación - Comunicados Institucionales"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("comunicados"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _comunicadosservice.ComunicadosService === "undefined" ? Object : _comunicadosservice.ComunicadosService
    ])
], ComunicadosController);

//# sourceMappingURL=comunicados.controller.js.map