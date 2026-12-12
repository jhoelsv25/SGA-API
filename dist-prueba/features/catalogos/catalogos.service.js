"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogosService", {
    enumerable: true,
    get: function() {
        return CatalogosService;
    }
});
const _common = require("@nestjs/common");
const _fechalimautil = require("../../common/utils/fecha-lima.util");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _utils = require("./utils");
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
let CatalogosService = class CatalogosService {
    definicion(clave) {
        const tabla = _constants.TABLAS_SISTEMA.find((t)=>t.clave === clave);
        if (!tabla) throw new _common.NotFoundException(_constants.MENSAJES_TABLAS.TABLA_NO_ENCONTRADA);
        return tabla;
    }
    /** Todos los valores, también los dados de baja: hacen falta para mostrar lo ya registrado. */ async valores(clave) {
        const hoy = (0, _fechalimautil.fechaHoyLima)();
        const valores = await this.repository.listar(this.definicion(clave));
        return valores.map((v)=>({
                ...v,
                disponible: (0, _utils.estaDisponible)(v, hoy)
            }));
    }
    /**
   * Rechaza un valor que no se pueda elegir hoy. `anterior` es el que ya tenía el registro:
   * conservarlo siempre se permite, aunque esté dado de baja.
   */ async exigirDisponible(clave, codigo, anterior) {
        const valores = await this.valores(clave);
        const valor = valores.find((v)=>v.codigo === codigo);
        if (valor?.disponible || anterior && codigo === anterior) return valor;
        throw new _common.BadRequestException(_constants.MENSAJES_TABLAS.NO_DISPONIBLE(this.definicion(clave).dato, valores.filter((v)=>v.disponible).map((v)=>v.nombre)));
    }
    constructor(repository){
        this.repository = repository;
    }
};
CatalogosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.CatalogosRepository === "undefined" ? Object : _repositories.CatalogosRepository
    ])
], CatalogosService);

//# sourceMappingURL=catalogos.service.js.map