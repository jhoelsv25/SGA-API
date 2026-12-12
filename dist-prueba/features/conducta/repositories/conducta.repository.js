"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConductaRepository", {
    enumerable: true,
    get: function() {
        return ConductaRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _obtenerinfomatricula = /*#__PURE__*/ _interop_require_wildcard(require("./conducta/obtener-info-matricula"));
const _crearincidencia = /*#__PURE__*/ _interop_require_wildcard(require("./conducta/crear-incidencia"));
const _obtenerobservacionporid = /*#__PURE__*/ _interop_require_wildcard(require("./conducta/obtener-observacion-por-id"));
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
let ConductaRepository = class ConductaRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    llamadas() {
        return {
            obtenerInfoMatricula: (matriculaId)=>this.obtenerInfoMatricula(matriculaId)
        };
    }
    /**
   * Obtiene la información académica, sección, tutor y apoderado principal de la matrícula.
   */ async obtenerInfoMatricula(matriculaId) {
        return _obtenerinfomatricula.obtenerInfoMatricula(this.dependencias(), matriculaId);
    }
    /**
   * Verifica si un usuario docente dicta en la sección o es su tutor.
   */ async esDocenteDeSeccion(usuarioId, seccionId) {
        return _obtenerinfomatricula.esDocenteDeSeccion(this.dependencias(), usuarioId, seccionId);
    }
    /**
   * Verifica si un usuario es tutor de una sección.
   */ async esTutorDeSeccion(usuarioId, seccionId) {
        return _obtenerinfomatricula.esTutorDeSeccion(this.dependencias(), usuarioId, seccionId);
    }
    /**
   * Verifica si el usuario es apoderado registrado del estudiante de la matrícula.
   */ async esApoderadoDeEstudiante(usuarioId, matriculaId) {
        return _obtenerinfomatricula.esApoderadoDeEstudiante(this.dependencias(), usuarioId, matriculaId);
    }
    /**
   * Verifica si el usuario es el estudiante mismo de la matrícula.
   */ async esEstudianteDeMatricula(usuarioId, matriculaId) {
        return _obtenerinfomatricula.esEstudianteDeMatricula(this.dependencias(), usuarioId, matriculaId);
    }
    /**
   * Obtiene las matrículas asociadas a un usuario estudiante o apoderado.
   */ async obtenerMatriculasDeUsuario(usuarioId, rol) {
        return _obtenerinfomatricula.obtenerMatriculasDeUsuario(this.dependencias(), usuarioId, rol);
    }
    /**
   * Deduce el bimestre/periodo académico según la fecha.
   */ async deducirPeriodoId(matriculaId, fecha) {
        return _obtenerinfomatricula.deducirPeriodoId(this.dependencias(), matriculaId, fecha);
    }
    /**
   * Inserta una nueva incidencia de conducta.
   */ async crearIncidencia(dto, periodoId, registradoPorId, apoderadoNotificado) {
        return _crearincidencia.crearIncidencia(this.dependencias(), dto, periodoId, registradoPorId, apoderadoNotificado);
    }
    /**
   * Obtiene una incidencia por su ID.
   */ async obtenerIncidenciaPorId(id) {
        return _crearincidencia.obtenerIncidenciaPorId(this.dependencias(), id);
    }
    /**
   * Actualiza los campos permitidos de una incidencia.
   */ async actualizarIncidencia(id, dto) {
        return _crearincidencia.actualizarIncidencia(this.dependencias(), id, dto);
    }
    /**
   * Elimina una incidencia física (tras registrar auditoría con el motivo).
   */ async eliminarIncidencia(id) {
        return _crearincidencia.eliminarIncidencia(this.dependencias(), id);
    }
    /**
   * Consulta incidencias con filtros y paginación por cursores.
   */ async listarIncidencias(dto, visibleParaUsuarioId) {
        return _crearincidencia.listarIncidencias(this.dependencias(), dto, visibleParaUsuarioId);
    }
    /**
   * Crea una observación tutorial o psicopedagógica.
   */ async crearObservacion(dto, registradoPorId) {
        return _crearincidencia.crearObservacion(this.dependencias(), dto, registradoPorId);
    }
    /**
   * Obtiene una observación por su ID.
   */ async obtenerObservacionPorId(id) {
        return _obtenerobservacionporid.obtenerObservacionPorId(this.dependencias(), id);
    }
    /**
   * Lista observaciones con filtros y paginación por cursores.
   */ async listarObservaciones(dto) {
        return _obtenerobservacionporid.listarObservaciones(this.dependencias(), dto);
    }
    /**
   * Resumen para la ficha del estudiante: métricas por bimestre y gravedad.
   */ async obtenerResumenConducta(matriculaId) {
        return _obtenerobservacionporid.obtenerResumenConducta(this.dependencias(), this.llamadas(), matriculaId);
    }
    constructor(db){
        this.db = db;
    }
};
ConductaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ConductaRepository);

//# sourceMappingURL=conducta.repository.js.map