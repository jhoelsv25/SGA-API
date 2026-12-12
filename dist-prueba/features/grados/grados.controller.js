"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GradosController", {
    enumerable: true,
    get: function() {
        return GradosController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _gradosservice = require("./grados.service");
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
let GradosController = class GradosController {
    async findAll() {
        return this.service.findAll();
    }
    async findById(id) {
        return this.service.findById(id);
    }
    async update(id, dto, user, clientInfo) {
        return this.service.update(id, dto, user.id, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.grados.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar los grados de secundaria (1.° a 5.° en orden)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Listado de grados ordenados cronológicamente",
        type: [
            _dto.GradoResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], GradosController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.grados.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de un grado por ID"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del grado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Detalle del grado",
        type: _dto.GradoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], GradosController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _permisos.Permiso)("permiso.grados.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Editar el nombre visible de un grado (Solo Administrador)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del grado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Nombre del grado actualizado",
        type: _dto.GradoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateGradoDto === "undefined" ? Object : _dto.UpdateGradoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], GradosController.prototype, "update", null);
GradosController = _ts_decorate([
    (0, _swagger.ApiTags)("Grados"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_CURRICULO),
    (0, _common.Controller)("grados"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _gradosservice.GradosService === "undefined" ? Object : _gradosservice.GradosService
    ])
], GradosController);

//# sourceMappingURL=grados.controller.js.map