"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LibretasService", {
    enumerable: true,
    get: function() {
        return LibretasService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _ocrservice = require("../../core/ocr/ocr.service");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
const _repositories = require("./repositories");
const _utils = require("./utils");
const _programar = /*#__PURE__*/ _interop_require_wildcard(require("./services/libretas/programar"));
const _vistaprevia = /*#__PURE__*/ _interop_require_wildcard(require("./services/libretas/vista-previa"));
const _armarpublicacion = /*#__PURE__*/ _interop_require_wildcard(require("./services/libretas/armar-publicacion"));
const _clasificar = /*#__PURE__*/ _interop_require_wildcard(require("./services/libretas/clasificar"));
const _periododelanio = /*#__PURE__*/ _interop_require_wildcard(require("./services/libretas/periodo-del-anio"));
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
let LibretasService = class LibretasService {
    dependencias() {
        return {
            repository: this.repository,
            archivos: this.archivos,
            auditService: this.auditService,
            anioLectivo: this.anioLectivo,
            notificacionesService: this.notificacionesService,
            ocrService: this.ocrService
        };
    }
    llamadas() {
        return {
            armarPublicacion: (archivos, candidatos, porMatricula, otras, manualPorNombre)=>this.armarPublicacion(archivos, candidatos, porMatricula, otras, manualPorNombre),
            resolverElegido: (clasificado, manualPorNombre, porMatricula, otras, nombreArchivo)=>this.resolverElegido(clasificado, manualPorNombre, porMatricula, otras, nombreArchivo),
            candidatos: (deSeccion, otras)=>this.candidatos(deSeccion, otras),
            validarArchivos: (archivos)=>this.validarArchivos(archivos),
            periodoDelAnio: (periodoId)=>this.periodoDelAnio(periodoId),
            exigirProgramacion: (periodoId)=>this.exigirProgramacion(periodoId),
            exigirAlcance: (actor, seccionId)=>this.exigirAlcance(actor, seccionId),
            alcanceEfectivo: (actor)=>this.alcanceEfectivo(actor),
            puedeProgramar: (actor)=>this.puedeProgramar(actor),
            exigirPrograma: (actor)=>this.exigirPrograma(actor),
            notificarPublicacion: (items, bimestre)=>this.notificarPublicacion(items, bimestre)
        };
    }
    async programar(periodoId, fechaLimite, actor, ip) {
        return _programar.programar(this.dependencias(), this.llamadas(), periodoId, fechaLimite, actor, ip);
    }
    async cambiarFecha(periodoId, fechaLimite, actor, ip) {
        return _programar.cambiarFecha(this.dependencias(), this.llamadas(), periodoId, fechaLimite, actor, ip);
    }
    async crearPendientesDeMatricula(matriculaId) {
        return _programar.crearPendientesDeMatricula(this.dependencias(), matriculaId);
    }
    async eliminarPendientesPorRetiro(matriculaId, fechaRetiro) {
        return _programar.eliminarPendientesPorRetiro(this.dependencias(), matriculaId, fechaRetiro);
    }
    async vistaPrevia(seccionId, periodoId, archivos, actor) {
        return _vistaprevia.vistaPrevia(this.dependencias(), this.llamadas(), seccionId, periodoId, archivos, actor);
    }
    async publicar(seccionId, periodoId, archivos, asignaciones, actor, ip) {
        return _vistaprevia.publicar(this.dependencias(), this.llamadas(), seccionId, periodoId, archivos, asignaciones, actor, ip);
    }
    async cambiarAlcance(rolId, alcance, actor, ip) {
        return _vistaprevia.cambiarAlcance(this.dependencias(), rolId, alcance, actor, ip);
    }
    async listarAlcances(actor) {
        return _vistaprevia.listarAlcances(this.dependencias(), actor);
    }
    async seguimiento(periodoId, actor) {
        return _vistaprevia.seguimiento(this.dependencias(), this.llamadas(), periodoId, actor);
    }
    async detalle(seccionId, periodoId, actor) {
        return _vistaprevia.detalle(this.dependencias(), this.llamadas(), seccionId, periodoId, actor);
    }
    async misLibretas(actor) {
        return _vistaprevia.misLibretas(this.dependencias(), actor);
    }
    async abrir(libretaId, actor, ip) {
        return _vistaprevia.abrir(this.dependencias(), this.llamadas(), libretaId, actor, ip);
    }
    async historial(libretaId, actor) {
        return _vistaprevia.historial(this.dependencias(), libretaId, actor);
    }
    async contexto(actor) {
        return _vistaprevia.contexto(this.dependencias(), this.llamadas(), actor);
    }
    async armarPublicacion(archivos, candidatos, porMatricula, otras, manualPorNombre) {
        return _armarpublicacion.armarPublicacion(this.dependencias(), this.llamadas(), archivos, candidatos, porMatricula, otras, manualPorNombre);
    }
    resolverElegido(clasificado, manualPorNombre, porMatricula, otras, nombreArchivo) {
        return _armarpublicacion.resolverElegido(clasificado, manualPorNombre, porMatricula, otras, nombreArchivo);
    }
    async clasificar(seccionId, periodoId, anioId, archivos) {
        return _clasificar.clasificar(this.dependencias(), this.llamadas(), seccionId, periodoId, anioId, archivos);
    }
    candidatos(deSeccion, otras) {
        return _clasificar.candidatos(deSeccion, otras);
    }
    validarArchivos(archivos) {
        return _clasificar.validarArchivos(archivos);
    }
    async periodoDelAnio(periodoId) {
        return _periododelanio.periodoDelAnio(this.dependencias(), periodoId);
    }
    async exigirProgramacion(periodoId) {
        return _periododelanio.exigirProgramacion(this.dependencias(), periodoId);
    }
    async exigirAlcance(actor, seccionId) {
        return _periododelanio.exigirAlcance(this.dependencias(), this.llamadas(), actor, seccionId);
    }
    async alcanceEfectivo(actor) {
        return _periododelanio.alcanceEfectivo(this.dependencias(), actor);
    }
    puedeProgramar(actor) {
        return _periododelanio.puedeProgramar(actor);
    }
    exigirPrograma(actor) {
        return _periododelanio.exigirPrograma(this.llamadas(), actor);
    }
    async notificarPublicacion(items, bimestre) {
        return _periododelanio.notificarPublicacion(this.dependencias(), items, bimestre);
    }
    constructor(repository, archivos, auditService, anioLectivo, notificacionesService, ocrService){
        this.repository = repository;
        this.archivos = archivos;
        this.auditService = auditService;
        this.anioLectivo = anioLectivo;
        this.notificacionesService = notificacionesService;
        this.ocrService = ocrService;
    }
};
LibretasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.LibretasRepository === "undefined" ? Object : _repositories.LibretasRepository,
        typeof _utils.LibretaArchivoStore === "undefined" ? Object : _utils.LibretaArchivoStore,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _ocrservice.OcrService === "undefined" ? Object : _ocrservice.OcrService
    ])
], LibretasService);

//# sourceMappingURL=libretas.service.js.map