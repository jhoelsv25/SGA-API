"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClavesMarcadoController", {
    enumerable: true,
    get: function() {
        return ClavesMarcadoController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _clavesmarcadoservice = require("./claves-marcado.service");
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
let ClavesMarcadoController = class ClavesMarcadoController {
    generar(user, clientInfo) {
        return this.service.generarFaltantes(user.id, clientInfo.ip);
    }
    asignar(personaId, dto, user, clientInfo) {
        return this.service.asignar(personaId, dto, user.id, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Post)("claves-marcado/generar"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Generar código y verificación del personal que aún no los tiene (solo Soporte TI)",
        description: "La verificación se devuelve una sola vez; después no se puede consultar."
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.GeneracionClavesResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], ClavesMarcadoController.prototype, "generar", null);
_ts_decorate([
    (0, _common.Put)("personas/:personaId/clave-marcado"),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar o restablecer el código y la verificación (solo Soporte TI)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ClaveMarcadoDto
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AsignarClaveMarcadoDto === "undefined" ? Object : _dto.AsignarClaveMarcadoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], ClavesMarcadoController.prototype, "asignar", null);
ClavesMarcadoController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Código de marcado del personal (RF-007)"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.codigos_personal.administrar"),
    (0, _common.Controller)("credenciales"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _clavesmarcadoservice.ClavesMarcadoService === "undefined" ? Object : _clavesmarcadoservice.ClavesMarcadoService
    ])
], ClavesMarcadoController);

//# sourceMappingURL=claves-marcado.controller.js.map