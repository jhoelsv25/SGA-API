"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SolicitudesKioskoController", {
    enumerable: true,
    get: function() {
        return SolicitudesKioskoController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _throttler = require("@nestjs/throttler");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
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
let SolicitudesKioskoController = class SolicitudesKioskoController {
    registrar(dto) {
        return this.solicitudesService.registrar(dto.llavePublica);
    }
    findAll() {
        return this.solicitudesService.findAll();
    }
    aprobar(id, dto, user, clientInfo) {
        return this.solicitudesService.aprobar(id, dto.equipoId, user.id, clientInfo.ip, dto.nombre);
    }
    renombrar(id, dto, user, clientInfo) {
        return this.solicitudesService.renombrar(id, dto.nombre, user.id, clientInfo.ip);
    }
    revocar(id, user, clientInfo) {
        return this.solicitudesService.revocar(id, user.id, clientInfo.ip);
    }
    rechazar(id, user, clientInfo) {
        return this.solicitudesService.rechazar(id, user.id, clientInfo.ip);
    }
    constructor(solicitudesService){
        this.solicitudesService = solicitudesService;
    }
};
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Post)(),
    (0, _common.HttpCode)(200),
    (0, _throttler.Throttle)({
        long: {
            limit: 40,
            ttl: 60000
        }
    }),
    (0, _swagger.ApiOperation)({
        summary: "Registrar un navegador kiosko y consultar su estado (Público)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EstadoSolicitudKioskoDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.LlaveKioskoDto === "undefined" ? Object : _dto.LlaveKioskoDto
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], SolicitudesKioskoController.prototype, "registrar", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.aprobar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar solicitudes de aprobación de kioskos"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.SolicitudKioskoResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], SolicitudesKioskoController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Post)(":id/aprobar"),
    (0, _common.HttpCode)(204),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.aprobar"),
    (0, _swagger.ApiOperation)({
        summary: "Aprobar una solicitud y vincularla a un kiosko"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AprobarSolicitudKioskoDto === "undefined" ? Object : _dto.AprobarSolicitudKioskoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], SolicitudesKioskoController.prototype, "aprobar", null);
_ts_decorate([
    (0, _common.Patch)(":id/nombre"),
    (0, _common.HttpCode)(204),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.aprobar"),
    (0, _swagger.ApiOperation)({
        summary: "Poner o cambiar el nombre de una computadora kiosko"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.RenombrarSolicitudKioskoDto === "undefined" ? Object : _dto.RenombrarSolicitudKioskoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], SolicitudesKioskoController.prototype, "renombrar", null);
_ts_decorate([
    (0, _common.Post)(":id/revocar"),
    (0, _common.HttpCode)(204),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.aprobar"),
    (0, _swagger.ApiOperation)({
        summary: "Revocar un kiosko aprobado"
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
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], SolicitudesKioskoController.prototype, "revocar", null);
_ts_decorate([
    (0, _common.Post)(":id/rechazar"),
    (0, _common.HttpCode)(204),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.kioskos.aprobar"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar una solicitud pendiente"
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
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], SolicitudesKioskoController.prototype, "rechazar", null);
SolicitudesKioskoController = _ts_decorate([
    (0, _swagger.ApiTags)("Aprobación de kioskos"),
    (0, _common.Controller)("solicitudes-kiosko"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _solicitudeskioskoservice.SolicitudesKioskoService === "undefined" ? Object : _solicitudeskioskoservice.SolicitudesKioskoService
    ])
], SolicitudesKioskoController);

//# sourceMappingURL=solicitudes-kiosko.controller.js.map