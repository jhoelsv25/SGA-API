"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AccesosController", {
    enumerable: true,
    get: function() {
        return AccesosController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _accesosservice = require("./accesos.service");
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
let AccesosController = class AccesosController {
    buscar(query) {
        return this.service.buscar(query.q);
    }
    detalle(personaId) {
        return this.service.detalle(personaId);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("personas"),
    (0, _swagger.ApiOperation)({
        summary: "Buscar personas de cualquier grupo por DNI o nombre"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.BuscarAccesosDto === "undefined" ? Object : _dto.BuscarAccesosDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AccesosController.prototype, "buscar", null);
_ts_decorate([
    (0, _common.Get)("personas/:personaId"),
    (0, _swagger.ApiOperation)({
        summary: "Accesos de una persona: PIN, carné, código biométrico y cuenta web"
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], AccesosController.prototype, "detalle", null);
AccesosController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Accesos y credenciales (RF-007)"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.accesos.consultar"),
    (0, _common.Controller)("accesos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _accesosservice.AccesosService === "undefined" ? Object : _accesosservice.AccesosService
    ])
], AccesosController);

//# sourceMappingURL=accesos.controller.js.map