"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SeccionesController", {
    enumerable: true,
    get: function() {
        return SeccionesController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../common/anio-lectivo");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _seccionesservice = require("./secciones.service");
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
let SeccionesController = class SeccionesController {
    async create(dto, usuario, clientInfo) {
        return this.service.create(dto, usuario.id, clientInfo.ip);
    }
    async clonar(dto, usuario, clientInfo) {
        return this.service.clonar(dto, usuario.id, clientInfo.ip);
    }
    async update(id, dto, usuario, clientInfo) {
        return this.service.update(id, dto, usuario.id, clientInfo.ip);
    }
    async cerrar(id, usuario, clientInfo) {
        return this.service.cerrar(id, usuario.id, clientInfo.ip);
    }
    async findAll(query) {
        return this.service.findAll(query);
    }
    async findById(id) {
        return this.service.findById(id);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SECCIONES),
    (0, _swagger.ApiOperation)({
        summary: "Crear una nueva sección con su carga académica automática"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Sección creada exitosamente",
        type: _dto.SeccionResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateSeccionDto === "undefined" ? Object : _dto.CreateSeccionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SeccionesController.prototype, "create", null);
_ts_decorate([
    (0, _common.Post)("clonar"),
    (0, _decorators.MenuAccess)(_constants.MENU_SECCIONES),
    (0, _swagger.ApiOperation)({
        summary: "Clonar la estructura de secciones de un año escolar anterior al año de trabajo (P-25)",
        description: "Copia las secciones del año origen al año destino, generando automáticamente su carga académica y omitiendo duplicadas."
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Resultado de la clonación de secciones",
        type: _dto.ClonarSeccionesResultadoDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ClonarSeccionesDto === "undefined" ? Object : _dto.ClonarSeccionesDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SeccionesController.prototype, "clonar", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _decorators.MenuAccess)(_constants.MENU_SECCIONES),
    (0, _swagger.ApiOperation)({
        summary: "Modificar datos de una sección existente"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la sección a modificar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Sección actualizada",
        type: _dto.SeccionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateSeccionDto === "undefined" ? Object : _dto.UpdateSeccionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SeccionesController.prototype, "update", null);
_ts_decorate([
    (0, _common.Patch)(":id/cerrar"),
    (0, _decorators.MenuAccess)(_constants.MENU_SECCIONES),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar una sección sin estudiantes matriculados"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la sección a cerrar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Sección cerrada",
        type: _dto.SeccionResponseDto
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
], SeccionesController.prototype, "cerrar", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar las secciones del año lectivo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Listado de secciones",
        type: [
            _dto.SeccionResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SeccionQueryDto === "undefined" ? Object : _dto.SeccionQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], SeccionesController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de una sección por su UUID"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la sección"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Detalle de la sección",
        type: _dto.SeccionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], SeccionesController.prototype, "findById", null);
SeccionesController = _ts_decorate([
    (0, _swagger.ApiTags)("Secciones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso."
    }),
    (0, _common.Controller)("secciones"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _seccionesservice.SeccionesService === "undefined" ? Object : _seccionesservice.SeccionesService
    ])
], SeccionesController);

//# sourceMappingURL=secciones.controller.js.map