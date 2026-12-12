"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposAccesoController", {
    enumerable: true,
    get: function() {
        return EquiposAccesoController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _constants = require("./constants");
const _dto = require("./dto");
const _equiposaccesoservice = require("./equipos-acceso.service");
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
let EquiposAccesoController = class EquiposAccesoController {
    findAll(estado) {
        return this.equiposAccesoService.findAll(_constants.ESTADOS_EQUIPO_ACCESO.find((e)=>e === estado));
    }
    autorizar(id, dto, user, clientInfo) {
        return this.equiposAccesoService.autorizar(id, user.id, dto.vigenteHasta, clientInfo.ip);
    }
    rechazar(id, dto, user, clientInfo) {
        return this.equiposAccesoService.rechazar(id, user.id, dto.motivo, clientInfo.ip);
    }
    revocar(id, dto, user, clientInfo) {
        return this.equiposAccesoService.revocar(id, user.id, dto.motivo, clientInfo.ip);
    }
    constructor(equiposAccesoService){
        this.equiposAccesoService = equiposAccesoService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.equipos_acceso.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar los equipos desde los que los usuarios inician sesión en SGA-NET"
    }),
    (0, _swagger.ApiQuery)({
        name: "estado",
        required: false,
        enum: _constants.ESTADOS_EQUIPO_ACCESO
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.EquipoAccesoResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("estado", new _common.ParseIntPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], EquiposAccesoController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Post)(":id/autorizar"),
    (0, _permisos.Permiso)("permiso.equipos_acceso.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Autorizar un equipo de acceso (opcionalmente hasta una fecha)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EquipoAccesoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AutorizarEquipoAccesoDto === "undefined" ? Object : _dto.AutorizarEquipoAccesoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], EquiposAccesoController.prototype, "autorizar", null);
_ts_decorate([
    (0, _common.Post)(":id/rechazar"),
    (0, _permisos.Permiso)("permiso.equipos_acceso.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar la solicitud de un equipo pendiente"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EquipoAccesoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.MotivoEquipoAccesoDto === "undefined" ? Object : _dto.MotivoEquipoAccesoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], EquiposAccesoController.prototype, "rechazar", null);
_ts_decorate([
    (0, _common.Post)(":id/revocar"),
    (0, _permisos.Permiso)("permiso.equipos_acceso.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Revocar un equipo autorizado"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EquipoAccesoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.MotivoEquipoAccesoDto === "undefined" ? Object : _dto.MotivoEquipoAccesoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], EquiposAccesoController.prototype, "revocar", null);
EquiposAccesoController = _ts_decorate([
    (0, _swagger.ApiTags)("Equipos de acceso"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("equipos-acceso"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _equiposaccesoservice.EquiposAccesoService === "undefined" ? Object : _equiposaccesoservice.EquiposAccesoService
    ])
], EquiposAccesoController);

//# sourceMappingURL=equipos-acceso.controller.js.map