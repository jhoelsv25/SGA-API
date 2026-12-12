"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConsolidadoDocenteRepository", {
    enumerable: true,
    get: function() {
        return ConsolidadoDocenteRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _obtenerperiodo = /*#__PURE__*/ _interop_require_wildcard(require("./consolidado/obtener-periodo"));
const _calcularmetricas = /*#__PURE__*/ _interop_require_wildcard(require("./consolidado/calcular-metricas"));
const _obtenerdetallesesiones = /*#__PURE__*/ _interop_require_wildcard(require("./consolidado/obtener-detalle-sesiones"));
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
let ConsolidadoDocenteRepository = class ConsolidadoDocenteRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    async obtenerPeriodo(periodoId) {
        return _obtenerperiodo.obtenerPeriodo(this.dependencias(), periodoId);
    }
    async listarDocentesConSesionesEnPeriodo(fechaInicio, fechaFin, docenteId) {
        return _obtenerperiodo.listarDocentesConSesionesEnPeriodo(this.dependencias(), fechaInicio, fechaFin, docenteId);
    }
    async obtenerConsolidadosVigentesPeriodo(periodoId) {
        return _obtenerperiodo.obtenerConsolidadosVigentesPeriodo(this.dependencias(), periodoId);
    }
    async obtenerConsolidadoVigenteDocente(docenteId, periodoId) {
        return _obtenerperiodo.obtenerConsolidadoVigenteDocente(this.dependencias(), docenteId, periodoId);
    }
    async obtenerConsolidadoPorId(consolidadoId) {
        return _obtenerperiodo.obtenerConsolidadoPorId(this.dependencias(), consolidadoId);
    }
    async calcularMetricasDocente(docenteId, fechaInicio, fechaFin) {
        return _calcularmetricas.calcularMetricasDocente(this.dependencias(), docenteId, fechaInicio, fechaFin);
    }
    /** Compromisos pendientes (vigentes y no anulados) del docente en el bimestre. */ async contarCompromisosPendientes(docenteId, periodoId) {
        return _calcularmetricas.contarCompromisosPendientes(this.dependencias(), docenteId, periodoId);
    }
    /** Valor vigente de una variable de sistema, o null si no está cargada. */ async valorVariable(codigo) {
        return _calcularmetricas.valorVariable(this.dependencias(), codigo);
    }
    async crearConsolidado(datos) {
        return _calcularmetricas.crearConsolidado(this.dependencias(), datos);
    }
    async actualizarDecision(consolidadoId, decision, observacion) {
        return _calcularmetricas.actualizarDecision(this.dependencias(), consolidadoId, decision, observacion);
    }
    async reabrirConsolidado(consolidadoId) {
        return _calcularmetricas.reabrirConsolidado(this.dependencias(), consolidadoId);
    }
    async cerrarConNuevaVersion(consolidadoAnteriorId, motivoCambio, metricasRecalculadas, generadoPorId) {
        return _calcularmetricas.cerrarConNuevaVersion(this.dependencias(), consolidadoAnteriorId, motivoCambio, metricasRecalculadas, generadoPorId);
    }
    async listarHistorialVersiones(docenteId, periodoId) {
        return _calcularmetricas.listarHistorialVersiones(this.dependencias(), docenteId, periodoId);
    }
    async obtenerDetalleSesiones(docenteId, fechaInicio, fechaFin) {
        return _obtenerdetallesesiones.obtenerDetalleSesiones(this.dependencias(), docenteId, fechaInicio, fechaFin);
    }
    async crearSolicitudRevision(datos) {
        return _obtenerdetallesesiones.crearSolicitudRevision(this.dependencias(), datos);
    }
    async obtenerSolicitudPendiente(consolidadoId) {
        return _obtenerdetallesesiones.obtenerSolicitudPendiente(this.dependencias(), consolidadoId);
    }
    async obtenerSolicitudPorId(solicitudId) {
        return _obtenerdetallesesiones.obtenerSolicitudPorId(this.dependencias(), solicitudId);
    }
    async resolverSolicitud(solicitudId, accion, respuesta, resueltoPorId) {
        return _obtenerdetallesesiones.resolverSolicitud(this.dependencias(), solicitudId, accion, respuesta, resueltoPorId);
    }
    async obtenerDocenteDePersona(personaId) {
        return _obtenerdetallesesiones.obtenerDocenteDePersona(this.dependencias(), personaId);
    }
    async consolidadoCerradoBloqueante(docenteId, fecha) {
        return _obtenerdetallesesiones.consolidadoCerradoBloqueante(this.dependencias(), docenteId, fecha);
    }
    constructor(db){
        this.db = db;
    }
};
ConsolidadoDocenteRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ConsolidadoDocenteRepository);

//# sourceMappingURL=consolidado-docente.repository.js.map