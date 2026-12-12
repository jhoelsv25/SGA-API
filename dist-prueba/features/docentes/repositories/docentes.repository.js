"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DocentesRepository", {
    enumerable: true,
    get: function() {
        return DocentesRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _findbyid = /*#__PURE__*/ _interop_require_wildcard(require("./docentes/find-by-id"));
const _cesar = /*#__PURE__*/ _interop_require_wildcard(require("./docentes/cesar"));
const _detalle = /*#__PURE__*/ _interop_require_wildcard(require("./docentes/detalle"));
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
let DocentesRepository = class DocentesRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    llamadas() {
        return {
            findById: (id, ejecutor)=>this.findById(id, ejecutor),
            generarSiguienteCodigo: (fecha)=>this.generarSiguienteCodigo(fecha)
        };
    }
    async findById(id, ejecutor = this.db) {
        return _findbyid.findById(id, ejecutor);
    }
    async obtenerDetalle(docente, vista) {
        return _detalle.obtenerDetalle(this.dependencias(), docente, vista);
    }
    async findByCodigo(codigo) {
        return _findbyid.findByCodigo(this.dependencias(), codigo);
    }
    async generarSiguienteCodigo(fecha = new Date()) {
        return _findbyid.generarSiguienteCodigo(this.dependencias(), fecha);
    }
    async findByPersonaId(personaId) {
        return _findbyid.findByPersonaId(this.dependencias(), personaId);
    }
    async findAll(query) {
        return _findbyid.findAll(this.dependencias(), query);
    }
    async create(data) {
        return _findbyid.create(this.dependencias(), this.llamadas(), data);
    }
    async update(id, dto) {
        return _findbyid.update(this.dependencias(), this.llamadas(), id, dto);
    }
    async cesar(id, fechaCese, actorId) {
        return _cesar.cesar(this.dependencias(), this.llamadas(), id, fechaCese, actorId);
    }
    /** Cursos asignados al docente en un año académico en curso o reabierto. */ async contarCargaVigente(docenteId) {
        return _cesar.contarCargaVigente(this.dependencias(), docenteId);
    }
    /** Reactiva un docente cesado: vuelve a 'activo', limpia la fecha de cese y reabre su cuenta. */ async reactivar(id, actorId) {
        return _cesar.reactivar(this.dependencias(), this.llamadas(), id, actorId);
    }
    async obtenerResumen(query) {
        return _cesar.obtenerResumen(this.dependencias(), query);
    }
    constructor(db){
        this.db = db;
    }
};
DocentesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], DocentesRepository);

//# sourceMappingURL=docentes.repository.js.map