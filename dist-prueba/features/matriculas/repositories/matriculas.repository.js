"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculasRepository", {
    enumerable: true,
    get: function() {
        return MatriculasRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _findmatriculabyid = /*#__PURE__*/ _interop_require_wildcard(require("./matriculas/find-matricula-by-id"));
const _listarseccionesactivasdeanio = /*#__PURE__*/ _interop_require_wildcard(require("./matriculas/listar-secciones-activas-de-anio"));
const _obtenerresumenpromocionporanio = /*#__PURE__*/ _interop_require_wildcard(require("./matriculas/obtener-resumen-promocion-por-anio"));
const _maptoresponsedto = /*#__PURE__*/ _interop_require_wildcard(require("./matriculas/map-to-response-dto"));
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
let MatriculasRepository = class MatriculasRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    llamadas() {
        return {
            findAnioById: (anioId)=>this.findAnioById(anioId),
            findAnioParaMatricula: (anioId)=>this.findAnioParaMatricula(anioId),
            findEstudiantesPorCodigosODocumentos: (identificadores)=>this.findEstudiantesPorCodigosODocumentos(identificadores),
            mapToResponseDto: (r)=>this.mapToResponseDto(r)
        };
    }
    async findMatriculaById(id) {
        return _findmatriculabyid.findMatriculaById(this.dependencias(), this.llamadas(), id);
    }
    async findMatriculaByEstudianteYAnio(estudianteId, anioAcademicoId) {
        return _findmatriculabyid.findMatriculaByEstudianteYAnio(this.dependencias(), estudianteId, anioAcademicoId);
    }
    async findEstudianteById(estudianteId) {
        return _findmatriculabyid.findEstudianteById(this.dependencias(), estudianteId);
    }
    async findSeccionById(seccionId) {
        return _findmatriculabyid.findSeccionById(this.dependencias(), seccionId);
    }
    async findAnioById(anioId) {
        return _findmatriculabyid.findAnioById(this.dependencias(), anioId);
    }
    async findAnioParaMatricula(anioId) {
        return _findmatriculabyid.findAnioParaMatricula(this.dependencias(), this.llamadas(), anioId);
    }
    async findEstudiantePorCodigoODocumento(identificador) {
        return _findmatriculabyid.findEstudiantePorCodigoODocumento(this.llamadas(), identificador);
    }
    async findEstudiantesPorCodigosODocumentos(identificadores) {
        return _findmatriculabyid.findEstudiantesPorCodigosODocumentos(this.dependencias(), identificadores);
    }
    async findMatriculasDeEstudiantesEnAnio(estudianteIds, anioAcademicoId) {
        return _findmatriculabyid.findMatriculasDeEstudiantesEnAnio(this.dependencias(), estudianteIds, anioAcademicoId);
    }
    async listarSeccionesActivasDeAnio(anioAcademicoId) {
        return _listarseccionesactivasdeanio.listarSeccionesActivasDeAnio(this.dependencias(), anioAcademicoId);
    }
    async obtenerResumen(query, anioClsId) {
        return _listarseccionesactivasdeanio.obtenerResumen(this.dependencias(), this.llamadas(), query, anioClsId);
    }
    async hasApoderadoPrincipal(estudianteId) {
        return _listarseccionesactivasdeanio.hasApoderadoPrincipal(this.dependencias(), estudianteId);
    }
    async getNextCorrelativo(anio) {
        return _listarseccionesactivasdeanio.getNextCorrelativo(this.dependencias(), anio);
    }
    async countMatriculadosActivosEnSeccion(seccionId) {
        return _listarseccionesactivasdeanio.countMatriculadosActivosEnSeccion(this.dependencias(), seccionId);
    }
    async hasActividadRegistrada(matriculaId) {
        return _listarseccionesactivasdeanio.hasActividadRegistrada(this.dependencias(), matriculaId);
    }
    async create(data) {
        return _listarseccionesactivasdeanio.create(this.dependencias(), data);
    }
    async update(id, data) {
        return _listarseccionesactivasdeanio.update(this.dependencias(), id, data);
    }
    async delete(id) {
        return _listarseccionesactivasdeanio.deleteRecord(this.dependencias(), id);
    }
    async actualizarEstadoEstudiante(estudianteId, nuevoEstado) {
        return _listarseccionesactivasdeanio.actualizarEstadoEstudiante(this.dependencias(), estudianteId, nuevoEstado);
    }
    /**
   * Marca al estudiante como egresado y anula sus credenciales físicas (QR/carné) activas,
   * conservando su historial académico y acceso de consulta a libretas/constancias.
   */ async egresarEstudianteYDesactivarCredenciales(estudianteId) {
        return _listarseccionesactivasdeanio.egresarEstudianteYDesactivarCredenciales(this.dependencias(), estudianteId);
    }
    async obtenerResumenPromocionPorAnio(anioOrigenId, anioDestinoId) {
        return _obtenerresumenpromocionporanio.obtenerResumenPromocionPorAnio(this.dependencias(), anioOrigenId, anioDestinoId);
    }
    async desactivarEstudianteYCredenciales(estudianteId, nuevoEstado, actorId) {
        return _obtenerresumenpromocionporanio.desactivarEstudianteYCredenciales(this.dependencias(), estudianteId, nuevoEstado, actorId);
    }
    async findMatriculas(query) {
        return _obtenerresumenpromocionporanio.findMatriculas(this.dependencias(), query);
    }
    async obtenerEstudiantesCulminadosSeccion(seccionOrigenId) {
        return _obtenerresumenpromocionporanio.obtenerEstudiantesCulminadosSeccion(this.dependencias(), seccionOrigenId);
    }
    async getDatosConstancia(matriculaId) {
        return _obtenerresumenpromocionporanio.getDatosConstancia(this.dependencias(), matriculaId);
    }
    mapToResponseDto(r) {
        return _maptoresponsedto.mapToResponseDto(r);
    }
    constructor(db){
        this.db = db;
    }
};
MatriculasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], MatriculasRepository);

//# sourceMappingURL=matriculas.repository.js.map