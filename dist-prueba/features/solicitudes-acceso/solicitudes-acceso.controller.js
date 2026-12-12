"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SolicitudesAccesoController", {
    enumerable: true,
    get: function() {
        return SolicitudesAccesoController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _permisos = require("../../common/permisos");
const _dto = require("./dto");
const _solicitudesaccesoservice = require("./solicitudes-acceso.service");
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
let SolicitudesAccesoController = class SolicitudesAccesoController {
    listar(query) {
        return this.service.listar(query);
    }
    resolver(id, dto, usuario, clientInfo) {
        return this.service.resolver(id, dto, usuario, clientInfo?.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar solicitudes de acceso y credenciales"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ListarSolicitudesAccesoDto === "undefined" ? Object : _dto.ListarSolicitudesAccesoDto
    ]),
    _ts_metadata("design:returntype", void 0)
], SolicitudesAccesoController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Patch)(":id/resolver"),
    (0, _swagger.ApiOperation)({
        summary: "Marcar una solicitud de acceso como atendida o rechazada"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la solicitud"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ResolverSolicitudAccesoDto === "undefined" ? Object : _dto.ResolverSolicitudAccesoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], SolicitudesAccesoController.prototype, "resolver", null);
SolicitudesAccesoController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Solicitudes de acceso"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.accesos.consultar"),
    (0, _common.Controller)("solicitudes-acceso"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _solicitudesaccesoservice.SolicitudesAccesoService === "undefined" ? Object : _solicitudesaccesoservice.SolicitudesAccesoService
    ])
], SolicitudesAccesoController);

//# sourceMappingURL=solicitudes-acceso.controller.js.map