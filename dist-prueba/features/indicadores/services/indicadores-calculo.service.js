"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IndicadoresCalculoService", {
    enumerable: true,
    get: function() {
        return IndicadoresCalculoService;
    }
});
const _fichadocenteutil = require("../../../common/utils/ficha-docente.util");
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _aniosservice = require("../../anio-escolar/anios.service");
const _constants = require("../constants");
const _indicadorescalculorepository = require("../repositories/indicadores-calculo.repository");
const _calculoindicadoresutil = require("../utils/calculo-indicadores.util");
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
let IndicadoresCalculoService = class IndicadoresCalculoService {
    /** El encabezado del año es opcional: si no llega, se usa el año vigente. */ async anioConsultado() {
        const id = this.anioLectivoCls.id() ?? (await this.aniosService.anioVigente())?.id;
        if (!id) throw new _common.BadRequestException("No hay un año escolar en curso.");
        return id;
    }
    /**
   * HU1: Calcula el tablero de indicadores CSP, ISA, IGM para el colegio o con filtros.
   * Traza: CP-RF020-01, CP-RF020-02, CP-RF020-03, CP-RF020-04, CP-RF020-05, CP-RF020-06.
   */ async obtenerTablero(query) {
        if (query.fechaInicio && query.fechaFin && query.fechaFin < query.fechaInicio) {
            throw new _common.BadRequestException("La fecha de fin no puede ser anterior a la fecha de inicio.");
        }
        const anioAcademicoId = await this.anioConsultado();
        let periodo = null;
        if (query.periodoId) {
            periodo = await this.repository.obtenerPeriodoPorId(query.periodoId);
            if (!periodo) {
                throw new _common.NotFoundException(_constants.MENSAJES_INDICADORES.PERIODO_NO_ENCONTRADO);
            }
        } else if (!query.fechaInicio && !query.fechaFin) {
            periodo = await this.repository.obtenerPeriodoEnCurso(anioAcademicoId);
        }
        const enCurso = periodo?.estado === "en_curso";
        const filtros = {
            anioAcademicoId,
            periodoId: periodo?.id,
            fechaInicio: query.fechaInicio,
            fechaFin: query.fechaFin,
            docenteId: query.docenteId,
            cursoId: query.cursoId,
            seccionId: query.seccionId
        };
        const conteoSesiones = await this.repository.contarSesiones(filtros);
        const conteoLibretas = await this.repository.contarLibretas(filtros);
        const conteoMateriales = await this.repository.contarMateriales(filtros);
        const csp = (0, _calculoindicadoresutil.estructurarCsp)(conteoSesiones, enCurso);
        const isa = (0, _calculoindicadoresutil.estructurarIsa)(conteoLibretas, enCurso);
        const igm = (0, _calculoindicadoresutil.estructurarIgm)(conteoMateriales, enCurso);
        let detallePorCursos;
        if (query.docenteId) {
            const cursosDocente = await this.repository.listarCursosDeDocente(query.docenteId, anioAcademicoId, periodo?.id);
            detallePorCursos = [];
            for (const curso of cursosDocente){
                const filtrosCurso = {
                    ...filtros,
                    docenteId: query.docenteId,
                    cursoId: curso.cursoId,
                    seccionId: curso.seccionId
                };
                const sesionesCurso = await this.repository.contarSesiones(filtrosCurso);
                const materialesCurso = await this.repository.contarMateriales(filtrosCurso);
                detallePorCursos.push({
                    cursoId: curso.cursoId,
                    cursoNombre: curso.cursoNombre,
                    seccionId: curso.seccionId,
                    seccionNombre: curso.seccionNombre,
                    gradoNombre: curso.gradoNombre,
                    csp: (0, _calculoindicadoresutil.estructurarCsp)(sesionesCurso, enCurso),
                    igm: (0, _calculoindicadoresutil.estructurarIgm)(materialesCurso, enCurso)
                });
            }
        }
        const respuesta = {
            periodoId: periodo?.id ?? null,
            periodoNombre: periodo?.nombre ?? null,
            enCurso,
            csp,
            isa,
            igm
        };
        if (detallePorCursos !== undefined) {
            respuesta.detallePorCursos = detallePorCursos;
        }
        return respuesta;
    }
    /**
   * HU1: Calcula el CSP del período o rango especificado.
   * Traza: CP-RF020-01, CP-RF020-04, CP-RF020-05.
   */ async calcularCsp(filtros) {
        let enCurso = false;
        if (filtros.periodoId) {
            const periodo = await this.repository.obtenerPeriodoPorId(filtros.periodoId);
            enCurso = periodo?.estado === "en_curso";
        }
        const conteo = await this.repository.contarSesiones(filtros);
        return (0, _calculoindicadoresutil.estructurarCsp)(conteo, enCurso);
    }
    /**
   * HU1: Calcula el ISA del período o rango especificado.
   * Traza: CP-RF020-02, CP-RF020-05.
   */ async calcularIsa(filtros) {
        let enCurso = false;
        if (filtros.periodoId) {
            const periodo = await this.repository.obtenerPeriodoPorId(filtros.periodoId);
            enCurso = periodo?.estado === "en_curso";
        }
        const conteo = await this.repository.contarLibretas(filtros);
        return (0, _calculoindicadoresutil.estructurarIsa)(conteo, enCurso);
    }
    /**
   * HU1: Calcula el IGM del período o rango especificado.
   * Traza: CP-RF020-03, CP-RF020-04, CP-RF020-05.
   */ async calcularIgm(filtros) {
        let enCurso = false;
        if (filtros.periodoId) {
            const periodo = await this.repository.obtenerPeriodoPorId(filtros.periodoId);
            enCurso = periodo?.estado === "en_curso";
        }
        const conteo = await this.repository.contarMateriales(filtros);
        return (0, _calculoindicadoresutil.estructurarIgm)(conteo, enCurso);
    }
    /**
   * HU1: Consulta de indicadores para el docente autenticado (alcance propio).
   * Traza: CP-RF020-07.
   */ async obtenerMisIndicadores(personaId, periodoId) {
        const docente = await this.repository.obtenerDocentePorPersonaId(personaId);
        if (!docente) {
            throw (0, _fichadocenteutil.sinFichaDocente)();
        }
        const anioAcademicoId = await this.anioConsultado();
        let periodo = null;
        if (periodoId) {
            periodo = await this.repository.obtenerPeriodoPorId(periodoId);
            if (!periodo) {
                throw new _common.NotFoundException(_constants.MENSAJES_INDICADORES.PERIODO_NO_ENCONTRADO);
            }
        } else {
            periodo = await this.repository.obtenerPeriodoEnCurso(anioAcademicoId);
        }
        const enCurso = periodo?.estado === "en_curso";
        const filtrosGlobales = {
            anioAcademicoId,
            periodoId: periodo?.id,
            docenteId: docente.id
        };
        const sesionesGlobal = await this.repository.contarSesiones(filtrosGlobales);
        const materialesGlobal = await this.repository.contarMateriales(filtrosGlobales);
        const csp = (0, _calculoindicadoresutil.estructurarCsp)(sesionesGlobal, enCurso);
        const igm = (0, _calculoindicadoresutil.estructurarIgm)(materialesGlobal, enCurso);
        const cursosDocente = await this.repository.listarCursosDeDocente(docente.id, anioAcademicoId, periodo?.id);
        const cursos = [];
        for (const curso of cursosDocente){
            const filtrosCurso = {
                ...filtrosGlobales,
                cursoId: curso.cursoId,
                seccionId: curso.seccionId
            };
            const sesionesCurso = await this.repository.contarSesiones(filtrosCurso);
            const materialesCurso = await this.repository.contarMateriales(filtrosCurso);
            cursos.push({
                cursoId: curso.cursoId,
                cursoNombre: curso.cursoNombre,
                seccionId: curso.seccionId,
                seccionNombre: curso.seccionNombre,
                gradoNombre: curso.gradoNombre,
                csp: (0, _calculoindicadoresutil.estructurarCsp)(sesionesCurso, enCurso),
                igm: (0, _calculoindicadoresutil.estructurarIgm)(materialesCurso, enCurso)
            });
        }
        const docenteNombre = [
            docente.nombres,
            docente.apellidoPaterno,
            docente.apellidoMaterno
        ].filter(Boolean).join(" ");
        return {
            docenteId: docente.id,
            docenteNombre,
            periodoId: periodo?.id ?? null,
            periodoNombre: periodo?.nombre ?? null,
            enCurso,
            csp,
            igm,
            cursos
        };
    }
    constructor(repository, anioLectivoCls, aniosService){
        this.repository = repository;
        this.anioLectivoCls = anioLectivoCls;
        this.aniosService = aniosService;
    }
};
IndicadoresCalculoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _indicadorescalculorepository.IndicadoresCalculoRepository === "undefined" ? Object : _indicadorescalculorepository.IndicadoresCalculoRepository,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService
    ])
], IndicadoresCalculoService);

//# sourceMappingURL=indicadores-calculo.service.js.map