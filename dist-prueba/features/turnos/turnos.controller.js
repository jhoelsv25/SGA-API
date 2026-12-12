"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TurnosController", {
    enumerable: true,
    get: function() {
        return TurnosController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _turnosservice = require("./turnos.service");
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
let TurnosController = class TurnosController {
    async findAll() {
        return this.turnosService.findAll();
    }
    async findById(id) {
        return this.turnosService.findById(id);
    }
    async create(dto, user, clientInfo) {
        return this.turnosService.create(dto, user.id, clientInfo.ip);
    }
    async update(id, dto, user, clientInfo) {
        return this.turnosService.update(id, dto, user.id, clientInfo.ip);
    }
    async patch(id, dto, user, clientInfo) {
        return this.turnosService.update(id, dto, user.id, clientInfo.ip);
    }
    async toggleActivo(id, activo, user, clientInfo) {
        return this.turnosService.toggleActivo(id, Boolean(activo), user.id, clientInfo.ip);
    }
    constructor(turnosService){
        this.turnosService = turnosService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.turnos.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar turnos oficiales de marcación"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.TurnoResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], TurnosController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.turnos.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de un turno"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.TurnoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], TurnosController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.turnos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar turno para estudiantes, docentes o administrativos"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.TurnoResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateTurnoDto === "undefined" ? Object : _dto.CreateTurnoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], TurnosController.prototype, "create", null);
_ts_decorate([
    (0, _common.Put)(":id"),
    (0, _permisos.Permiso)("permiso.turnos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Modificar horarios y ventanas de un turno"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.TurnoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateTurnoDto === "undefined" ? Object : _dto.UpdateTurnoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], TurnosController.prototype, "update", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _permisos.Permiso)("permiso.turnos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Modificar parcialmente horarios y ventanas de un turno"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.TurnoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateTurnoDto === "undefined" ? Object : _dto.UpdateTurnoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], TurnosController.prototype, "patch", null);
_ts_decorate([
    (0, _common.Patch)(":id/toggle-activo"),
    (0, _permisos.Permiso)("permiso.turnos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Activar o desactivar un turno"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.TurnoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)("activo")),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Boolean,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], TurnosController.prototype, "toggleActivo", null);
TurnosController = _ts_decorate([
    (0, _swagger.ApiTags)("Turnos"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("turnos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _turnosservice.TurnosService === "undefined" ? Object : _turnosservice.TurnosService
    ])
], TurnosController);

//# sourceMappingURL=turnos.controller.js.map