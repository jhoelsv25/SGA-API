"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConsolidadoDocenteService", {
    enumerable: true,
    get: function() {
        return ConsolidadoDocenteService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _institucionservice = require("../../institucion/institucion.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _repositories = require("../repositories");
const _exigiracceso = /*#__PURE__*/ _interop_require_wildcard(require("./consolidado/exigir-acceso"));
const _obtenerdetalle = /*#__PURE__*/ _interop_require_wildcard(require("./consolidado/obtener-detalle"));
const _resolversolicitud = /*#__PURE__*/ _interop_require_wildcard(require("./consolidado/resolver-solicitud"));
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
let ConsolidadoDocenteService = class ConsolidadoDocenteService {
    dependencias() {
        return {
            repository: this.repository,
            auditService: this.auditService,
            notificacionesService: this.notificacionesService,
            institucionService: this.institucionService
        };
    }
    llamadas() {
        return {
            exigirDirectorOAdmin: (actor)=>this.exigirDirectorOAdmin(actor),
            exigirAccesoGeneral: (actor)=>this.exigirAccesoGeneral(actor),
            minutosHoraPedagogica: ()=>this.minutosHoraPedagogica()
        };
    }
    exigirDirectorOAdmin(actor) {
        return _exigiracceso.exigirDirectorOAdmin(actor);
    }
    exigirAccesoGeneral(actor) {
        return _exigiracceso.exigirAccesoGeneral(actor);
    }
    /** Duración de la hora pedagógica; un cambio solo afecta a los consolidados que se generen después. */ async minutosHoraPedagogica() {
        return _exigiracceso.minutosHoraPedagogica(this.dependencias());
    }
    async generarConsolidados(dto, actor) {
        return _exigiracceso.generarConsolidados(this.dependencias(), this.llamadas(), dto, actor);
    }
    async listarConsolidadosPeriodo(dto, actor) {
        return _exigiracceso.listarConsolidadosPeriodo(this.dependencias(), this.llamadas(), dto, actor);
    }
    async obtenerDetalle(consolidadoId, actor) {
        return _obtenerdetalle.obtenerDetalle(this.dependencias(), consolidadoId, actor);
    }
    async obtenerMiSeguimiento(periodoId, actor) {
        return _obtenerdetalle.obtenerMiSeguimiento(this.dependencias(), periodoId, actor);
    }
    async registrarDecision(consolidadoId, dto, actor) {
        return _obtenerdetalle.registrarDecision(this.dependencias(), this.llamadas(), consolidadoId, dto, actor);
    }
    async reabrirConsolidado(consolidadoId, actor) {
        return _obtenerdetalle.reabrirConsolidado(this.dependencias(), this.llamadas(), consolidadoId, actor);
    }
    async cerrarConsolidado(consolidadoId, dto, actor) {
        return _obtenerdetalle.cerrarConsolidado(this.dependencias(), this.llamadas(), consolidadoId, dto, actor);
    }
    async historialVersiones(consolidadoId, actor) {
        return _obtenerdetalle.historialVersiones(this.dependencias(), this.llamadas(), consolidadoId, actor);
    }
    async solicitarRevision(consolidadoId, dto, actor) {
        return _obtenerdetalle.solicitarRevision(this.dependencias(), consolidadoId, dto, actor);
    }
    async resolverSolicitud(solicitudId, dto, actor) {
        return _resolversolicitud.resolverSolicitud(this.dependencias(), this.llamadas(), solicitudId, dto, actor);
    }
    async exportarExcel(periodoId, actor, generadoPor) {
        return _resolversolicitud.exportarExcel(this.dependencias(), this.llamadas(), periodoId, actor, generadoPor);
    }
    async descargarFichaPdf(consolidadoId, actor) {
        return _resolversolicitud.descargarFichaPdf(this.dependencias(), consolidadoId, actor);
    }
    /**
   * Validador público invocado por Sesiones (RF-011) y Ausencias (RF-012)
   * para bloquear modificaciones si el consolidado está cerrado (CP-RF013-06).
   */ async validarModificacionPermitida(docenteId, fecha) {
        return _resolversolicitud.validarModificacionPermitida(this.dependencias(), docenteId, fecha);
    }
    constructor(repository, auditService, notificacionesService, institucionService){
        this.repository = repository;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
        this.institucionService = institucionService;
    }
};
ConsolidadoDocenteService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.ConsolidadoDocenteRepository === "undefined" ? Object : _repositories.ConsolidadoDocenteRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService
    ])
], ConsolidadoDocenteService);

//# sourceMappingURL=consolidado-docente.service.js.map