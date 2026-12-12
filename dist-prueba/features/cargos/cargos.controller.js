"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargosController", {
    enumerable: true,
    get: function() {
        return CargosController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _cargosservice = require("./cargos.service");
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
let CargosController = class CargosController {
    async findAll(vigentes) {
        return this.cargosService.findAll(vigentes ?? false);
    }
    async findById(id) {
        return this.cargosService.findById(id);
    }
    async create(dto, user, client) {
        return this.cargosService.create(dto, user.id, client.ip);
    }
    async update(id, dto, user, client) {
        return this.cargosService.update(id, dto, user.id, client.ip);
    }
    async deactivate(id, user, client) {
        return this.cargosService.deactivate(id, user.id, client.ip);
    }
    async reactivate(id, user, client) {
        return this.cargosService.reactivate(id, user.id, client.ip);
    }
    constructor(cargosService){
        this.cargosService = cargosService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar cargos con sus roles sugeridos"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.CargoResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("vigentes", new _common.ParseBoolPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Boolean
    ]),
    _ts_metadata("design:returntype", Promise)
], CargosController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Detalle de un cargo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CargoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], CargosController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: "Crear un cargo con sus roles sugeridos"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.CargoResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "Ya existe un cargo con ese nombre"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateCargoDto === "undefined" ? Object : _dto.CreateCargoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CargosController.prototype, "create", null);
_ts_decorate([
    (0, _common.Put)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Editar un cargo o sus roles sugeridos"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CargoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateCargoDto === "undefined" ? Object : _dto.UpdateCargoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CargosController.prototype, "update", null);
_ts_decorate([
    (0, _common.Patch)(":id/deactivate"),
    (0, _swagger.ApiOperation)({
        summary: "Desactivar un cargo (no si hay personal vigente con él)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CargoResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Cargo asignado a personal vigente"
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
], CargosController.prototype, "deactivate", null);
_ts_decorate([
    (0, _common.Patch)(":id/reactivate"),
    (0, _swagger.ApiOperation)({
        summary: "Reactivar un cargo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CargoResponseDto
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
], CargosController.prototype, "reactivate", null);
CargosController = _ts_decorate([
    (0, _swagger.ApiTags)("Seguridad - Cargos"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.cargos.administrar"),
    (0, _common.Controller)("cargos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _cargosservice.CargosService === "undefined" ? Object : _cargosservice.CargosService
    ])
], CargosController);

//# sourceMappingURL=cargos.controller.js.map