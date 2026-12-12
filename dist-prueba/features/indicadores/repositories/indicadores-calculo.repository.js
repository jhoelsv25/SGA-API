"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IndicadoresCalculoRepository", {
    enumerable: true,
    get: function() {
        return IndicadoresCalculoRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
let IndicadoresCalculoRepository = class IndicadoresCalculoRepository {
    async obtenerPeriodoPorId(periodoId) {
        const [periodo] = await this.db.select({
            id: _schema.periodosAcademicos.id,
            nombre: _schema.periodosAcademicos.nombre,
            estado: _schema.periodosAcademicos.estado,
            fechaInicio: _schema.periodosAcademicos.fechaInicio,
            fechaFin: _schema.periodosAcademicos.fechaFin
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId)).limit(1);
        if (!periodo) {
            return null;
        }
        return {
            id: periodo.id,
            nombre: periodo.nombre,
            estado: periodo.estado,
            fechaInicio: String(periodo.fechaInicio),
            fechaFin: String(periodo.fechaFin)
        };
    }
    async obtenerPeriodoEnCurso(anioAcademicoId) {
        const [periodo] = await this.db.select({
            id: _schema.periodosAcademicos.id,
            nombre: _schema.periodosAcademicos.nombre,
            estado: _schema.periodosAcademicos.estado,
            fechaInicio: _schema.periodosAcademicos.fechaInicio,
            fechaFin: _schema.periodosAcademicos.fechaFin
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.periodosAcademicos.estado, "en_curso"))).limit(1);
        if (!periodo) {
            return null;
        }
        return {
            id: periodo.id,
            nombre: periodo.nombre,
            estado: periodo.estado,
            fechaInicio: String(periodo.fechaInicio),
            fechaFin: String(periodo.fechaFin)
        };
    }
    async contarSesiones(filtros) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, filtros.anioAcademicoId)
        ];
        let fechaInicio = filtros.fechaInicio;
        let fechaFin = filtros.fechaFin;
        if (!fechaInicio && !fechaFin && filtros.periodoId) {
            const periodo = await this.obtenerPeriodoPorId(filtros.periodoId);
            if (periodo) {
                fechaInicio = periodo.fechaInicio;
                fechaFin = periodo.fechaFin;
            }
        }
        if (fechaInicio && fechaFin) {
            condiciones.push((0, _drizzleorm.between)(_schema.sesionesClase.fecha, fechaInicio, fechaFin));
        }
        if (filtros.docenteId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, filtros.docenteId));
        }
        if (filtros.cursoId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, filtros.cursoId));
        }
        if (filtros.seccionId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.horarios.seccionId, filtros.seccionId));
        }
        const [resultado] = await this.db.select({
            planificadas: (0, _drizzleorm.sql)`COALESCE(COUNT(*), 0)::int`,
            cumplidas: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.sesionesClase.estado} = 'cumplida'), 0)::int`,
            parciales: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.sesionesClase.estado} = 'parcial'), 0)::int`,
            noCumplidas: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.sesionesClase.estado} = 'no_cumplida'), 0)::int`,
            justificadas: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.sesionesClase.estado} = 'justificada'), 0)::int`
        }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).leftJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).where((0, _drizzleorm.and)(...condiciones));
        return {
            planificadas: Number(resultado?.planificadas ?? 0),
            cumplidas: Number(resultado?.cumplidas ?? 0),
            parciales: Number(resultado?.parciales ?? 0),
            noCumplidas: Number(resultado?.noCumplidas ?? 0),
            justificadas: Number(resultado?.justificadas ?? 0)
        };
    }
    async contarLibretas(filtros) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, filtros.anioAcademicoId),
            (0, _drizzleorm.sql)`(${_schema.matriculas.estado} <> 'retirado' OR ${_schema.matriculas.fechaRetiro} >= ${_schema.libretas.fechaLimite} OR ${_schema.matriculas.fechaRetiro} IS NULL)`
        ];
        if (filtros.periodoId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.libretas.periodoId, filtros.periodoId));
        }
        if (filtros.fechaInicio && filtros.fechaFin) {
            condiciones.push((0, _drizzleorm.between)(_schema.libretas.fechaLimite, filtros.fechaInicio, filtros.fechaFin));
        }
        if (filtros.seccionId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.matriculas.seccionId, filtros.seccionId));
        }
        const [resultado] = await this.db.select({
            programadas: (0, _drizzleorm.sql)`COALESCE(COUNT(*), 0)::int`,
            publicadasATiempo: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.libretas.estado} = 'a_tiempo'), 0)::int`,
            publicadasFueraDePlazo: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.libretas.estado} = 'fuera_de_plazo'), 0)::int`,
            pendientes: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.libretas.estado} = 'pendiente'), 0)::int`,
            vistasPorFamilia: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.libretas.vistoEn} IS NOT NULL), 0)::int`
        }).from(_schema.libretas).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.matriculas.id, _schema.libretas.matriculaId)).where((0, _drizzleorm.and)(...condiciones));
        return {
            programadas: Number(resultado?.programadas ?? 0),
            publicadasATiempo: Number(resultado?.publicadasATiempo ?? 0),
            publicadasFueraDePlazo: Number(resultado?.publicadasFueraDePlazo ?? 0),
            pendientes: Number(resultado?.pendientes ?? 0),
            vistasPorFamilia: Number(resultado?.vistasPorFamilia ?? 0)
        };
    }
    async contarMateriales(filtros) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, filtros.anioAcademicoId),
            (0, _drizzleorm.eq)(_schema.materiales.vigente, true)
        ];
        let fechaInicio = filtros.fechaInicio;
        let fechaFin = filtros.fechaFin;
        if (!fechaInicio && !fechaFin && filtros.periodoId) {
            const periodo = await this.obtenerPeriodoPorId(filtros.periodoId);
            if (periodo) {
                fechaInicio = periodo.fechaInicio;
                fechaFin = periodo.fechaFin;
            }
        }
        if (fechaInicio && fechaFin) {
            condiciones.push((0, _drizzleorm.between)(_schema.materiales.fechaProgramada, fechaInicio, fechaFin));
        }
        if (filtros.docenteId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, filtros.docenteId));
        }
        if (filtros.cursoId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, filtros.cursoId));
        }
        if (filtros.seccionId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, filtros.seccionId));
        }
        const [resultado] = await this.db.select({
            planificados: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.materiales.esPlanificado} = true), 0)::int`,
            publicadosATiempo: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (
          WHERE ${_schema.materiales.esPlanificado} = true
            AND ${_schema.materiales.publicadoEn} IS NOT NULL
            AND (${_schema.materiales.publicadoEn})::date <= ${_schema.materiales.fechaProgramada}
        ), 0)::int`,
            publicadosFueraDePlazo: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (
          WHERE ${_schema.materiales.esPlanificado} = true
            AND ${_schema.materiales.publicadoEn} IS NOT NULL
            AND (${_schema.materiales.publicadoEn})::date > ${_schema.materiales.fechaProgramada}
        ), 0)::int`,
            pendientes: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (
          WHERE ${_schema.materiales.esPlanificado} = true
            AND ${_schema.materiales.publicadoEn} IS NULL
        ), 0)::int`,
            extras: (0, _drizzleorm.sql)`COALESCE(COUNT(*) FILTER (WHERE ${_schema.materiales.esPlanificado} = false), 0)::int`
        }).from(_schema.materiales).innerJoin(_schema.unidadesAprendizaje, (0, _drizzleorm.eq)(_schema.unidadesAprendizaje.id, _schema.materiales.unidadId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.unidadesAprendizaje.cursoSeccionId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).where((0, _drizzleorm.and)(...condiciones));
        return {
            planificados: Number(resultado?.planificados ?? 0),
            publicadosATiempo: Number(resultado?.publicadosATiempo ?? 0),
            publicadosFueraDePlazo: Number(resultado?.publicadosFueraDePlazo ?? 0),
            pendientes: Number(resultado?.pendientes ?? 0),
            extras: Number(resultado?.extras ?? 0)
        };
    }
    async listarCursosDeDocente(docenteId, anioAcademicoId, _periodoId) {
        const filas = await this.db.select({
            cursoId: _schema.cursos.id,
            cursoNombre: _schema.cursos.nombre,
            seccionId: _schema.secciones.id,
            seccionNombre: _schema.secciones.nombre,
            gradoNombre: _schema.grados.nombre
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"))).orderBy(_schema.grados.numero, _schema.secciones.nombre, _schema.cursos.nombre);
        return filas.map((f)=>({
                cursoId: f.cursoId,
                cursoNombre: f.cursoNombre,
                seccionId: f.seccionId,
                seccionNombre: f.seccionNombre,
                gradoNombre: f.gradoNombre
            }));
    }
    async obtenerDocentePorPersonaId(personaId) {
        const [docente] = await this.db.select({
            id: _schema.docentes.id,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.eq)(_schema.docentes.estado, "activo"), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
        if (!docente) {
            return null;
        }
        return {
            id: docente.id,
            nombres: docente.nombres,
            apellidoPaterno: docente.apellidoPaterno,
            apellidoMaterno: docente.apellidoMaterno ?? ""
        };
    }
    constructor(db){
        this.db = db;
    }
};
IndicadoresCalculoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], IndicadoresCalculoRepository);

//# sourceMappingURL=indicadores-calculo.repository.js.map