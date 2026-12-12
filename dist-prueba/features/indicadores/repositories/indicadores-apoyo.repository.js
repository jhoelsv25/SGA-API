"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IndicadoresApoyoRepository", {
    enumerable: true,
    get: function() {
        return IndicadoresApoyoRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _constants = require("../constants");
const _anioencurso = require("./anio-en-curso");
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
const personaDocente = (0, _pgcore.alias)(_schema.personas, "persona_apoyo_docente");
const nombreDocente = (p)=>(0, _drizzleorm.sql)`TRIM(${p.apellidoPaterno} || ' ' || COALESCE(${p.apellidoMaterno}, '') || ', ' || ${p.nombres})`;
/** Duración del bloque en minutos: la planificada de la sesión o, si no hay, la del horario. */ const minutosBloque = (0, _drizzleorm.sql)`COALESCE((EXTRACT(EPOCH FROM (COALESCE(${_schema.sesionesClase.horaFinPlan}, ${_schema.horarios.horaFin}) - COALESCE(${_schema.sesionesClase.horaInicioPlan}, ${_schema.horarios.horaInicio}))) / 60)::int, 0)`;
let IndicadoresApoyoRepository = class IndicadoresApoyoRepository {
    anioEnCurso() {
        return (0, _anioencurso.buscarAnioEnCurso)(this.db);
    }
    async listarPeriodos(anioAcademicoId) {
        const filas = await this.db.select({
            id: _schema.periodosAcademicos.id,
            nombre: _schema.periodosAcademicos.nombre,
            estado: _schema.periodosAcademicos.estado,
            fechaInicio: _schema.periodosAcademicos.fechaInicio,
            fechaFin: _schema.periodosAcademicos.fechaFin
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioAcademicoId)).orderBy((0, _drizzleorm.asc)(_schema.periodosAcademicos.fechaInicio));
        return filas.map((p)=>({
                id: p.id,
                nombre: p.nombre,
                estado: p.estado,
                fechaInicio: String(p.fechaInicio),
                fechaFin: String(p.fechaFin)
            }));
    }
    /** Mismos filtros para sesiones, ausencias y justificaciones: se aplican a la sesión. */ condiciones(filtros) {
        const c = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, filtros.anioAcademicoId),
            (0, _drizzleorm.between)(_schema.sesionesClase.fecha, filtros.desde, filtros.hasta)
        ];
        if (filtros.docenteId) c.push((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, filtros.docenteId));
        if (filtros.cursoId) c.push((0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, filtros.cursoId));
        if (filtros.seccionId) c.push((0, _drizzleorm.eq)(_schema.horarios.seccionId, filtros.seccionId));
        return c;
    }
    async sesiones(filtros) {
        const filas = await this.db.select({
            id: _schema.sesionesClase.id,
            fecha: _schema.sesionesClase.fecha,
            docenteId: _schema.sesionesClase.docenteId,
            docenteNombre: nombreDocente(personaDocente),
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
            estado: _schema.sesionesClase.estado,
            minutosBloque,
            minutosPerdidos: _schema.sesionesClase.minutosPerdidos,
            minutosRetraso: _schema.sesionesClase.minutosRetraso
        }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(personaDocente, (0, _drizzleorm.eq)(personaDocente.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)(...this.condiciones(filtros), (0, _drizzleorm.inArray)(_schema.sesionesClase.estado, [
            "cumplida",
            "parcial",
            "no_cumplida",
            "justificada"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.sesionesClase.fecha));
        return filas.map((f)=>({
                ...f,
                fecha: String(f.fecha),
                minutosBloque: Number(f.minutosBloque)
            }));
    }
    async ausencias(filtros) {
        const filas = await this.db.select({
            id: _schema.ausenciasSesion.id,
            sesionId: _schema.sesionesClase.id,
            fecha: _schema.sesionesClase.fecha,
            docenteId: _schema.sesionesClase.docenteId,
            docenteNombre: nombreDocente(personaDocente),
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
            minutos: (0, _drizzleorm.sql)`COALESCE(${_schema.ausenciasSesion.minutos}, 0)`,
            motivo: _schema.ausenciasSesion.motivo
        }).from(_schema.ausenciasSesion).innerJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.sesionesClase.id, _schema.ausenciasSesion.sesionClaseId)).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(personaDocente, (0, _drizzleorm.eq)(personaDocente.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)(...this.condiciones(filtros), (0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true), (0, _drizzleorm.eq)(_schema.ausenciasSesion.anulada, false))).orderBy((0, _drizzleorm.asc)(_schema.sesionesClase.fecha));
        return filas.map((f)=>({
                ...f,
                fecha: String(f.fecha),
                minutos: Number(f.minutos)
            }));
    }
    async justificaciones(filtros) {
        const filas = await this.db.select({
            sesionId: _schema.sesionesClase.id,
            fechaSesion: _schema.sesionesClase.fecha,
            docenteId: _schema.sesionesClase.docenteId,
            docenteNombre: nombreDocente(personaDocente),
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
            estado: _schema.sesionesClase.justificacionEstado,
            solicitadaEn: _schema.sesionesClase.justificacionSolicitadaEn,
            revisadaEn: _schema.sesionesClase.justificacionRevisadaEn
        }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(personaDocente, (0, _drizzleorm.eq)(personaDocente.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, filtros.anioAcademicoId), (0, _drizzleorm.gte)(_schema.sesionesClase.fecha, filtros.desde), (0, _drizzleorm.lte)(_schema.sesionesClase.fecha, filtros.hasta), (0, _drizzleorm.isNotNull)(_schema.sesionesClase.justificacionEstado), (0, _drizzleorm.isNotNull)(_schema.sesionesClase.justificacionSolicitadaEn), ...filtros.docenteId ? [
            (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, filtros.docenteId)
        ] : [], ...filtros.cursoId ? [
            (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, filtros.cursoId)
        ] : [], ...filtros.seccionId ? [
            (0, _drizzleorm.eq)(_schema.horarios.seccionId, filtros.seccionId)
        ] : []));
        return filas.map((f)=>({
                ...f,
                fechaSesion: String(f.fechaSesion),
                estado: f.estado ?? "",
                solicitadaEn: f.solicitadaEn ?? "",
                revisadaEn: f.revisadaEn
            }));
    }
    async diasSinClases(desde, hasta) {
        const filas = await this.db.select({
            dia: (0, _drizzleorm.sql)`to_char(d.dia, 'YYYY-MM-DD')`
        }).from(_schema.calendarioEventos).innerJoin((0, _drizzleorm.sql)`LATERAL generate_series(
              GREATEST(${_schema.calendarioEventos.fechaInicio}, ${desde}::date),
              LEAST(${_schema.calendarioEventos.fechaFin}, ${hasta}::date),
              interval '1 day'
            ) AS d(dia)`, (0, _drizzleorm.sql)`true`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.calendarioEventos.suspendeClases, true), (0, _drizzleorm.lte)(_schema.calendarioEventos.fechaInicio, hasta), (0, _drizzleorm.gte)(_schema.calendarioEventos.fechaFin, desde)));
        return [
            ...new Set(filas.map((f)=>f.dia))
        ];
    }
    async avisoDiasJustificacion() {
        const [fila] = await this.db.select({
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, _constants.VARIABLE_JUSTIFICACION_AVISO_DIAS), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
        const n = Number.parseInt(fila?.valor ?? "", 10);
        return Number.isNaN(n) || n < 0 ? null : n;
    }
    constructor(db){
        this.db = db;
    }
};
IndicadoresApoyoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], IndicadoresApoyoRepository);

//# sourceMappingURL=indicadores-apoyo.repository.js.map