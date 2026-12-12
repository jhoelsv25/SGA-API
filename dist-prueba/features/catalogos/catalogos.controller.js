"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogosController", {
    enumerable: true,
    get: function() {
        return CatalogosController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _catalogosservice = require("./catalogos.service");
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
let CatalogosController = class CatalogosController {
    valores(clave) {
        return this.service.valores(clave);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(":clave"),
    (0, _swagger.ApiOperation)({
        summary: "Valores de una tabla del sistema, con su disponibilidad"
    }),
    _ts_param(0, (0, _common.Param)("clave")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogosController.prototype, "valores", null);
CatalogosController = _ts_decorate([
    (0, _swagger.ApiTags)("Tablas del sistema"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("catalogos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], CatalogosController);

//# sourceMappingURL=catalogos.controller.js.map