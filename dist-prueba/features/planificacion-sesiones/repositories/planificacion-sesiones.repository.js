"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PlanificacionSesionesRepository", {
    enumerable: true,
    get: function() {
        return PlanificacionSesionesRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _areas = /*#__PURE__*/ _interop_require_wildcard(require("./planificacion/areas"));
const _bloquesbase = /*#__PURE__*/ _interop_require_wildcard(require("./planificacion/bloques-base"));
const _base = /*#__PURE__*/ _interop_require_wildcard(require("./planificacion/base"));
const _planificacionesdeldia = /*#__PURE__*/ _interop_require_wildcard(require("./planificacion/planificaciones-del-dia"));
const _documento = /*#__PURE__*/ _interop_require_wildcard(require("./planificacion/documento"));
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
let PlanificacionSesionesRepository = class PlanificacionSesionesRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    // ─── Catálogo curricular ───────────────────────────────────────────────────
    areas() {
        return _areas.areas(this.dependencias());
    }
    async competencias(areaCodigo) {
        return _areas.competencias(this.dependencias(), areaCodigo);
    }
    async competenciasPorIds(ids) {
        return _areas.competenciasPorIds(this.dependencias(), ids);
    }
    desempenos(competenciaId, grado) {
        return _areas.desempenos(this.dependencias(), competenciaId, grado);
    }
    async desempenosPorIds(ids) {
        return _areas.desempenosPorIds(this.dependencias(), ids);
    }
    async desempeno(id) {
        return _areas.desempeno(this.dependencias(), id);
    }
    async crearDesempeno(competenciaId, grado, texto) {
        return _areas.crearDesempeno(this.dependencias(), competenciaId, grado, texto);
    }
    async actualizarDesempeno(id, texto) {
        return _areas.actualizarDesempeno(this.dependencias(), id, texto);
    }
    async competenciaExiste(id) {
        return _areas.competenciaExiste(this.dependencias(), id);
    }
    async enfoques() {
        return _areas.enfoques(this.dependencias());
    }
    opciones(tipo) {
        return _areas.opciones(this.dependencias(), tipo);
    }
    // ─── Docente y bloques del horario ────────────────────────────────────────
    async docenteDePersona(personaId) {
        return _areas.docenteDePersona(this.dependencias(), personaId);
    }
    bloquesBase() {
        return _bloquesbase.bloquesBase(this.dependencias());
    }
    async bloque(horarioId) {
        return _bloquesbase.bloque(this.dependencias(), horarioId);
    }
    bloquesDeDocente(docenteId) {
        return _bloquesbase.bloquesDeDocente(this.dependencias(), docenteId);
    }
    async usuarioDeDocente(docenteId) {
        return _bloquesbase.usuarioDeDocente(this.dependencias(), docenteId);
    }
    async usuariosConRol(nombresRol) {
        return _bloquesbase.usuariosConRol(this.dependencias(), nombresRol);
    }
    // ─── Planificaciones ──────────────────────────────────────────────────────
    base() {
        return _base.base(this.dependencias());
    }
    async planificacion(id) {
        return _base.planificacion(this.dependencias(), id);
    }
    async planificacionDeBloque(horarioId, fecha) {
        return _base.planificacionDeBloque(this.dependencias(), horarioId, fecha);
    }
    async planificacionesDeDocente(docenteId, desde, hasta) {
        return _base.planificacionesDeDocente(this.dependencias(), docenteId, desde, hasta);
    }
    /** Planificaciones de cualquier día, con el bloque y el docente, de la más reciente a la más antigua. */ async historial(filtro) {
        return _base.historial(this.dependencias(), filtro);
    }
    async planificacionesDelDia(fecha) {
        return _planificacionesdeldia.planificacionesDelDia(this.dependencias(), fecha);
    }
    async competenciasDe(planificacionId) {
        return _planificacionesdeldia.competenciasDe(this.dependencias(), planificacionId);
    }
    async momentosDe(planificacionId) {
        return _planificacionesdeldia.momentosDe(this.dependencias(), planificacionId);
    }
    async comentariosDe(planificacionId) {
        return _planificacionesdeldia.comentariosDe(this.dependencias(), planificacionId);
    }
    /** Crea o reemplaza la planificación de un bloque con sus competencias y momentos, en una transacción. */ async guardar(datos, existenteId) {
        return _planificacionesdeldia.guardar(this.dependencias(), datos, existenteId);
    }
    async cambiarEstado(id, estado, sesionClaseId) {
        return _planificacionesdeldia.cambiarEstado(this.dependencias(), id, estado, sesionClaseId);
    }
    async agregarComentario(planificacionId, usuarioId, texto) {
        return _planificacionesdeldia.agregarComentario(this.dependencias(), planificacionId, usuarioId, texto);
    }
    // ─── Documento ────────────────────────────────────────────────────────────
    lemaAnual() {
        return _documento.lemaAnual(this.dependencias());
    }
    estudiantesDeCursosSeccion(ids) {
        return _documento.estudiantesDeCursosSeccion(this.dependencias(), ids);
    }
    nombreDeDocente(docenteId) {
        return _documento.nombreDeDocente(this.dependencias(), docenteId);
    }
    ultimoNumero(docenteId, horarioId) {
        return _documento.ultimoNumero(this.dependencias(), docenteId, horarioId);
    }
    ultimosDatosDeDocente(docenteId) {
        return _documento.ultimosDatosDeDocente(this.dependencias(), docenteId);
    }
    // ─── Calendario y sesiones ────────────────────────────────────────────────
    async periodoDeFecha(fecha) {
        return _planificacionesdeldia.periodoDeFecha(this.dependencias(), fecha);
    }
    async sesionDeBloque(horarioId, fecha) {
        return _planificacionesdeldia.sesionDeBloque(this.dependencias(), horarioId, fecha);
    }
    async sesion(id) {
        return _planificacionesdeldia.sesion(this.dependencias(), id);
    }
    async verificacionDeSesion(sesionId) {
        return _planificacionesdeldia.verificacionDeSesion(this.dependencias(), sesionId);
    }
    async guardarVerificacion(sesionClaseId, datos) {
        return _planificacionesdeldia.guardarVerificacion(this.dependencias(), sesionClaseId, datos);
    }
    /** Sesiones de un día con su marca de planificación (panel del supervisor). */ async sesionesConPlanificacion(fecha) {
        return _planificacionesdeldia.sesionesConPlanificacion(this.dependencias(), fecha);
    }
    constructor(db){
        this.db = db;
    }
};
PlanificacionSesionesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], PlanificacionSesionesRepository);

//# sourceMappingURL=planificacion-sesiones.repository.js.map