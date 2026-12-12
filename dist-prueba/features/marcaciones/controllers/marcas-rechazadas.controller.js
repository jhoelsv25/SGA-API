"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarcasRechazadasController", {
    enumerable: true,
    get: function() {
        return MarcasRechazadasController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../../common/decorators");
const _permisos = require("../../../common/permisos");
const _dto = require("../dto");
const _marcasrechazadasservice = require("../services/marcas-rechazadas.service");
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
let MarcasRechazadasController = class MarcasRechazadasController {
    listar(query) {
        return this.service.listar(query);
    }
    resumen(query) {
        return this.service.resumen(query);
    }
    reprocesar(dto, usuario, clientInfo) {
        return this.service.reprocesar(dto, usuario.id, clientInfo.ip);
    }
    descartar(dto, usuario, clientInfo) {
        return this.service.descartar(dto, usuario.id, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Marcas del reloj rechazadas (últimos 7 días por defecto)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MarcasRechazadasPaginadasResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ListarMarcasRechazadasQueryDto === "undefined" ? Object : _dto.ListarMarcasRechazadasQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], MarcasRechazadasController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Get)("resumen"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazos agrupados por motivo y por código (los más frecuentes primero)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ResumenMarcasRechazadasResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MarcasRechazadasRangoQueryDto === "undefined" ? Object : _dto.MarcasRechazadasRangoQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], MarcasRechazadasController.prototype, "resumen", null);
_ts_decorate([
    (0, _common.Post)("reprocesar"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Reprocesar las marcas «sin persona» de un código, después de asignarlo a una persona"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ReprocesarMarcasResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ReprocesarMarcasDto === "undefined" ? Object : _dto.ReprocesarMarcasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], MarcasRechazadasController.prototype, "reprocesar", null);
_ts_decorate([
    (0, _common.Post)("descartar"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Descartar marcas rechazadas (por ejemplo, las de prueba) sin borrarlas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.DescartarMarcasResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.DescartarMarcasDto === "undefined" ? Object : _dto.DescartarMarcasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], MarcasRechazadasController.prototype, "descartar", null);
MarcasRechazadasController = _ts_decorate([
    (0, _swagger.ApiTags)("Biométrico (RF-022)"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.marcas"),
    (0, _common.Controller)("biometrico/marcas-rechazadas"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _marcasrechazadasservice.MarcasRechazadasService === "undefined" ? Object : _marcasrechazadasservice.MarcasRechazadasService
    ])
], MarcasRechazadasController);

//# sourceMappingURL=marcas-rechazadas.controller.js.map