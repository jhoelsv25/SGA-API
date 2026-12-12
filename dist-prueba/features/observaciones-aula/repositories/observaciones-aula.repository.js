"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesAulaRepository", {
    enumerable: true,
    get: function() {
        return ObservacionesAulaRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _observacionesbaserepository = require("./observaciones-base.repository");
const _observacionescatalogorepository = require("./observaciones-catalogo.repository");
const _observacionesevaluacionrepository = require("./observaciones-evaluacion.repository");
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
let ObservacionesAulaRepository = class ObservacionesAulaRepository {
    obtener(...args) {
        return this.baseRepo.obtener(...args);
    }
    listar(...args) {
        return this.baseRepo.listar(...args);
    }
    listarDelDocente(...args) {
        return this.baseRepo.listarDelDocente(...args);
    }
    crear(...args) {
        return this.baseRepo.crear(...args);
    }
    actualizar(...args) {
        return this.baseRepo.actualizar(...args);
    }
    cerrarNotas(...args) {
        return this.baseRepo.cerrarNotas(...args);
    }
    obtenerDocente(...args) {
        return this.baseRepo.obtenerDocente(...args);
    }
    obtenerDocenteDePersona(...args) {
        return this.baseRepo.obtenerDocenteDePersona(...args);
    }
    obtenerCursoSeccion(...args) {
        return this.baseRepo.obtenerCursoSeccion(...args);
    }
    bloquesDelCurso(...args) {
        return this.baseRepo.bloquesDelCurso(...args);
    }
    periodoDeFecha(...args) {
        return this.baseRepo.periodoDeFecha(...args);
    }
    sesionDeHorario(...args) {
        return this.baseRepo.sesionDeHorario(...args);
    }
    anioEnCurso() {
        return this.baseRepo.anioEnCurso();
    }
    valoresVariables(...args) {
        return this.baseRepo.valoresVariables(...args);
    }
    usuarioDeDocente(...args) {
        return this.baseRepo.usuarioDeDocente(...args);
    }
    obtenerUsuario(...args) {
        return this.baseRepo.obtenerUsuario(...args);
    }
    usuarioTieneOpcion(...args) {
        return this.baseRepo.usuarioTieneOpcion(...args);
    }
    usuariosConOpcion(...args) {
        return this.baseRepo.usuariosConOpcion(...args);
    }
    usuarioActivo(...args) {
        return this.baseRepo.usuarioActivo(...args);
    }
    registrarAlertaEnviada(...args) {
        return this.baseRepo.registrarAlertaEnviada(...args);
    }
    observacionesDelObservador(...args) {
        return this.baseRepo.observacionesDelObservador(...args);
    }
    registrarCambio(...args) {
        return this.baseRepo.registrarCambio(...args);
    }
    cambios(...args) {
        return this.baseRepo.cambios(...args);
    }
    agregarNota(...args) {
        return this.evalRepo.agregarNota(...args);
    }
    obtenerNota(...args) {
        return this.evalRepo.obtenerNota(...args);
    }
    editarNota(...args) {
        return this.evalRepo.editarNota(...args);
    }
    notas(...args) {
        return this.evalRepo.notas(...args);
    }
    calificacionesVigentes(...args) {
        return this.evalRepo.calificacionesVigentes(...args);
    }
    historialCalificaciones(...args) {
        return this.evalRepo.historialCalificaciones(...args);
    }
    guardarBorrador(...args) {
        return this.evalRepo.guardarBorrador(...args);
    }
    nuevaVersionCalificacion(...args) {
        return this.evalRepo.nuevaVersionCalificacion(...args);
    }
    crearCompromiso(...args) {
        return this.evalRepo.crearCompromiso(...args);
    }
    obtenerCompromisoFila(...args) {
        return this.evalRepo.obtenerCompromisoFila(...args);
    }
    compromisoVigente(...args) {
        return this.evalRepo.compromisoVigente(...args);
    }
    compromisosVigentes(...args) {
        return this.evalRepo.compromisosVigentes(...args);
    }
    historialCompromisos(...args) {
        return this.evalRepo.historialCompromisos(...args);
    }
    editarCompromisoEnSitio(...args) {
        return this.evalRepo.editarCompromisoEnSitio(...args);
    }
    nuevaVersionCompromiso(...args) {
        return this.evalRepo.nuevaVersionCompromiso(...args);
    }
    cerrarCompromiso(...args) {
        return this.evalRepo.cerrarCompromiso(...args);
    }
    compromisosPorRevisar(...args) {
        return this.evalRepo.compromisosPorRevisar(...args);
    }
    comentarioDe(...args) {
        return this.evalRepo.comentarioDe(...args);
    }
    crearComentario(...args) {
        return this.evalRepo.crearComentario(...args);
    }
    crearArchivo(...args) {
        return this.evalRepo.crearArchivo(...args);
    }
    archivos(...args) {
        return this.evalRepo.archivos(...args);
    }
    instrumentoVigente() {
        return this.catalogoRepo.instrumentoVigente();
    }
    instrumento(...args) {
        return this.catalogoRepo.instrumento(...args);
    }
    instrumentos() {
        return this.catalogoRepo.instrumentos();
    }
    existeCodigoInstrumento(...args) {
        return this.catalogoRepo.existeCodigoInstrumento(...args);
    }
    crearInstrumento(...args) {
        return this.catalogoRepo.crearInstrumento(...args);
    }
    marcarInstrumentoVigente(...args) {
        return this.catalogoRepo.marcarInstrumentoVigente(...args);
    }
    docentesActivos() {
        return this.catalogoRepo.docentesActivos();
    }
    conteosPorDocente(...args) {
        return this.catalogoRepo.conteosPorDocente(...args);
    }
    calificacionesDelAnio(...args) {
        return this.catalogoRepo.calificacionesDelAnio(...args);
    }
    ultimaRetroalimentadaDelPeriodo(...args) {
        return this.catalogoRepo.ultimaRetroalimentadaDelPeriodo(...args);
    }
    constructor(db, baseRepo, evalRepo, catalogoRepo){
        this.baseRepo = baseRepo ?? new _observacionesbaserepository.ObservacionesBaseRepository(db);
        this.evalRepo = evalRepo ?? new _observacionesevaluacionrepository.ObservacionesEvaluacionRepository(db);
        this.catalogoRepo = catalogoRepo ?? new _observacionescatalogorepository.ObservacionesCatalogoRepository(db);
    }
};
ObservacionesAulaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _observacionesbaserepository.ObservacionesBaseRepository === "undefined" ? Object : _observacionesbaserepository.ObservacionesBaseRepository,
        typeof _observacionesevaluacionrepository.ObservacionesEvaluacionRepository === "undefined" ? Object : _observacionesevaluacionrepository.ObservacionesEvaluacionRepository,
        typeof _observacionescatalogorepository.ObservacionesCatalogoRepository === "undefined" ? Object : _observacionescatalogorepository.ObservacionesCatalogoRepository
    ])
], ObservacionesAulaRepository);

//# sourceMappingURL=observaciones-aula.repository.js.map