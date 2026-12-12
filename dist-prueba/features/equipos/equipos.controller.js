"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposController", {
    enumerable: true,
    get: function() {
        return EquiposController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _llavekioskodecorator = require("./decorators/llave-kiosko.decorator");
const _equiposservice = require("./equipos.service");
const _solicitudeskioskoservice = require("./solicitudes-kiosko.service");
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
let EquiposController = class EquiposController {
    async findAll() {
        return this.equiposService.findAll();
    }
    async validarKiosko(llave) {
        const validacion = await this.equiposService.validarKiosko(llave);
        // `validarKiosko` ya rechazó la petición sin llave
        return {
            ...validacion,
            computadora: await this.solicitudesService.computadoraDe(llave ?? "")
        };
    }
    async findById(id) {
        return this.equiposService.findById(id);
    }
    async create(dto, user, clientInfo) {
        return this.equiposService.create(dto, user.id, clientInfo.ip);
    }
    async update(id, dto, user, clientInfo) {
        return this.equiposService.update(id, dto, user.id, clientInfo.ip);
    }
    async toggleActivo(id, activo, user, clientInfo) {
        return this.equiposService.toggleActivo(id, Boolean(activo), user.id, clientInfo.ip);
    }
    async autorizar(id, dto, user, clientInfo) {
        return this.equiposService.autorizar(id, dto.llavePublica, user.id, clientInfo.ip);
    }
    constructor(equiposService, solicitudesService){
        this.equiposService = equiposService;
        this.solicitudesService = solicitudesService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar equipos registrados (kioskos y biométricos)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.EquipoResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], EquiposController.prototype, "findAll", null);
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Get)("validar-kiosko"),
    (0, _llavekioskodecorator.FirmadoPorKiosko)(),
    (0, _swagger.ApiOperation)({
        summary: "Validar si una terminal física de kiosko está autorizada (Público)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ValidarEquipoResponseDto
    }),
    _ts_param(0, (0, _llavekioskodecorator.LlaveKiosko)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], EquiposController.prototype, "validarKiosko", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de un equipo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EquipoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], EquiposController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar un nuevo equipo autorizado"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EquipoResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateEquipoDto === "undefined" ? Object : _dto.CreateEquipoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EquiposController.prototype, "create", null);
_ts_decorate([
    (0, _common.Put)(":id"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar datos de un equipo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EquipoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateEquipoDto === "undefined" ? Object : _dto.UpdateEquipoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EquiposController.prototype, "update", null);
_ts_decorate([
    (0, _common.Patch)(":id/toggle-activo"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Activar o desactivar un equipo inmediatamente"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EquipoResponseDto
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
], EquiposController.prototype, "toggleActivo", null);
_ts_decorate([
    (0, _common.Post)(":id/autorizar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Autorizar la terminal física desde la que se ejecuta la petición con su llave pública"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AutorizarEquipoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.LlaveKioskoDto === "undefined" ? Object : _dto.LlaveKioskoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], EquiposController.prototype, "autorizar", null);
EquiposController = _ts_decorate([
    (0, _swagger.ApiTags)("Equipos Autorizados"),
    (0, _common.Controller)("equipos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _equiposservice.EquiposService === "undefined" ? Object : _equiposservice.EquiposService,
        typeof _solicitudeskioskoservice.SolicitudesKioskoService === "undefined" ? Object : _solicitudeskioskoservice.SolicitudesKioskoService
    ])
], EquiposController);

//# sourceMappingURL=equipos.controller.js.map