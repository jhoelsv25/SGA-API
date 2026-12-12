"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AusenciasDocenteRepository", {
    enumerable: true,
    get: function() {
        return AusenciasDocenteRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _buscarsesion = /*#__PURE__*/ _interop_require_wildcard(require("./ausencias/buscar-sesion"));
const _crearversion = /*#__PURE__*/ _interop_require_wildcard(require("./ausencias/crear-version"));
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
let AusenciasDocenteRepository = class AusenciasDocenteRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    llamadas() {
        return {
            buscarSesionParaAusencia: (sesionId)=>this.buscarSesionParaAusencia(sesionId),
            buscarPorId: (id)=>this.buscarPorId(id)
        };
    }
    async buscarSesionParaAusencia(sesionId) {
        return _buscarsesion.buscarSesionParaAusencia(this.dependencias(), sesionId);
    }
    async buscarAusenciasVigentesDeSesion(sesionId, exceptoId) {
        return _buscarsesion.buscarAusenciasVigentesDeSesion(this.dependencias(), sesionId, exceptoId);
    }
    async buscarPorId(id) {
        return _buscarsesion.buscarPorId(this.dependencias(), this.llamadas(), id);
    }
    async buscarVersionesDeRaiz(raizId) {
        return _buscarsesion.buscarVersionesDeRaiz(this.dependencias(), this.llamadas(), raizId);
    }
    async crearAusenciaConFotos(datos, fotos) {
        return _buscarsesion.crearAusenciaConFotos(this.dependencias(), this.llamadas(), datos, fotos);
    }
    async crearNuevaVersion(versionAnteriorId, datosVersion, fotosNuevas, fotosRetiradasIds) {
        return _crearversion.crearNuevaVersion(this.dependencias(), this.llamadas(), versionAnteriorId, datosVersion, fotosNuevas, fotosRetiradasIds);
    }
    async anularAusencia(id, anuladaPorId, motivoAnulacion) {
        return _crearversion.anularAusencia(this.dependencias(), this.llamadas(), id, anuladaPorId, motivoAnulacion);
    }
    async guardarDescargo(id, descargo) {
        return _crearversion.guardarDescargo(this.dependencias(), id, descargo);
    }
    async listarSupervisor(filtros) {
        return _crearversion.listarSupervisor(this.dependencias(), this.llamadas(), filtros);
    }
    async listarPorDocente(docenteId, anioAcademicoId) {
        return _crearversion.listarPorDocente(this.dependencias(), this.llamadas(), docenteId, anioAcademicoId);
    }
    async docentePorPersonaId(personaId) {
        return _crearversion.docentePorPersonaId(this.dependencias(), personaId);
    }
    async usuarioPorPersonaId(personaId) {
        return _crearversion.usuarioPorPersonaId(this.dependencias(), personaId);
    }
    async bimestreEstaBloqueado(fecha, docenteId) {
        return _crearversion.bimestreEstaBloqueado(this.dependencias(), fecha, docenteId);
    }
    async obtenerVariableSistema(codigo) {
        return _crearversion.obtenerVariableSistema(this.dependencias(), codigo);
    }
    constructor(db){
        this.db = db;
    }
};
AusenciasDocenteRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AusenciasDocenteRepository);

//# sourceMappingURL=ausencias-docente.repository.js.map