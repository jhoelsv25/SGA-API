"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LibretasRepository", {
    enumerable: true,
    get: function() {
        return LibretasRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _aniodetrabajo = /*#__PURE__*/ _interop_require_wildcard(require("./libretas/anio-de-trabajo"));
const _publicar = /*#__PURE__*/ _interop_require_wildcard(require("./libretas/publicar"));
const _listarsecciones = /*#__PURE__*/ _interop_require_wildcard(require("./libretas/listar-secciones"));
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
let LibretasRepository = class LibretasRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    llamadas() {
        return {
            obtenerAlcance: (rolId)=>this.obtenerAlcance(rolId),
            adjuntarUsuariosFamilia: (rows)=>this.adjuntarUsuariosFamilia(rows)
        };
    }
    async anioDeTrabajo(headerId) {
        return _aniodetrabajo.anioDeTrabajo(this.dependencias(), headerId);
    }
    async obtenerPeriodo(periodoId) {
        return _aniodetrabajo.obtenerPeriodo(this.dependencias(), periodoId);
    }
    async existeProgramacion(periodoId) {
        return _aniodetrabajo.existeProgramacion(this.dependencias(), periodoId);
    }
    async programar(periodoId, anioId, fechaLimite) {
        return _aniodetrabajo.programar(this.dependencias(), periodoId, anioId, fechaLimite);
    }
    async cambiarFechaPendientes(periodoId, fechaLimite) {
        return _aniodetrabajo.cambiarFechaPendientes(this.dependencias(), periodoId, fechaLimite);
    }
    async crearPendientesDeMatricula(matriculaId) {
        return _aniodetrabajo.crearPendientesDeMatricula(this.dependencias(), matriculaId);
    }
    async eliminarPendientesAntesDeLimite(matriculaId, fechaRetiro) {
        return _aniodetrabajo.eliminarPendientesAntesDeLimite(this.dependencias(), matriculaId, fechaRetiro);
    }
    async listarDeSeccion(seccionId, periodoId) {
        return _aniodetrabajo.listarDeSeccion(this.dependencias(), this.llamadas(), seccionId, periodoId);
    }
    async listarCodigosOtrasSecciones(anioId, seccionId) {
        return _aniodetrabajo.listarCodigosOtrasSecciones(this.dependencias(), anioId, seccionId);
    }
    async obtenerAlcance(rolId) {
        return _aniodetrabajo.obtenerAlcance(this.dependencias(), rolId);
    }
    async guardarAlcance(rolId, alcance, actorId) {
        return _aniodetrabajo.guardarAlcance(this.dependencias(), this.llamadas(), rolId, alcance, actorId);
    }
    async listarAlcances() {
        return _aniodetrabajo.listarAlcances(this.dependencias());
    }
    async esTutorDeSeccion(personaId, seccionId) {
        return _aniodetrabajo.esTutorDeSeccion(this.dependencias(), personaId, seccionId);
    }
    async dictaEnSeccion(personaId, seccionId) {
        return _aniodetrabajo.dictaEnSeccion(this.dependencias(), personaId, seccionId);
    }
    async publicar(items, actorId) {
        return _publicar.publicar(this.dependencias(), items, actorId);
    }
    async seguimiento(periodoId, seccionIds) {
        return _publicar.seguimiento(this.dependencias(), periodoId, seccionIds);
    }
    async detalleSeccion(seccionId, periodoId) {
        return _publicar.detalleSeccion(this.dependencias(), seccionId, periodoId);
    }
    async misLibretas(personaId, rol) {
        return _publicar.misLibretas(this.dependencias(), personaId, rol);
    }
    async obtenerParaApertura(libretaId) {
        return _publicar.obtenerParaApertura(this.dependencias(), libretaId);
    }
    async registrarPrimeraVista(libretaId, usuarioId) {
        return _publicar.registrarPrimeraVista(this.dependencias(), libretaId, usuarioId);
    }
    async historial(libretaId) {
        return _publicar.historial(this.dependencias(), libretaId);
    }
    async listarPeriodos(anioId) {
        return _publicar.listarPeriodos(this.dependencias(), anioId);
    }
    async listarSecciones(anioId) {
        return _listarsecciones.listarSecciones(this.dependencias(), anioId);
    }
    async seccionesDePersona(personaId, alcance) {
        return _listarsecciones.seccionesDePersona(this.dependencias(), personaId, alcance);
    }
    async adjuntarUsuariosFamilia(rows) {
        return _listarsecciones.adjuntarUsuariosFamilia(this.dependencias(), rows);
    }
    constructor(db){
        this.db = db;
    }
};
LibretasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], LibretasRepository);

//# sourceMappingURL=libretas.repository.js.map