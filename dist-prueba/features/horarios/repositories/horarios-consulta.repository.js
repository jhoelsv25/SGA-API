"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosConsultaRepository", {
    enumerable: true,
    get: function() {
        return HorariosConsultaRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _utils = require("../utils");
const _bloquequeryhelper = require("./bloque-query.helper");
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
let HorariosConsultaRepository = class HorariosConsultaRepository {
    async consultarHorarioSeccionSql(seccionId) {
        const payload = {
            seccionId
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_horario_seccion(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado ?? {
            bloques: [],
            resumenHoras: []
        };
    }
    async findByDocente(anioId, docenteId) {
        const filas = await this.db.select({
            id: _schema.horarios.id,
            diaSemana: _schema.horarios.diaSemana,
            horaInicio: _schema.horarios.horaInicio,
            horaFin: _schema.horarios.horaFin,
            cursoNombre: _schema.cursos.nombre,
            colorHex: _schema.cursos.colorHex,
            seccionNombre: _schema.secciones.nombre,
            gradoNumero: _schema.grados.numero,
            aula: _schema.horarios.aula
        }).from(_schema.horarios).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.horarios.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId), (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId))).orderBy((0, _drizzleorm.asc)(_schema.horarios.diaSemana), (0, _drizzleorm.asc)(_schema.horarios.horaInicio));
        return filas.map((f)=>({
                id: f.id,
                diaSemana: f.diaSemana,
                horaInicio: (0, _utils.normalizarHora)(f.horaInicio),
                horaFin: (0, _utils.normalizarHora)(f.horaFin),
                cursoNombre: f.cursoNombre,
                colorHex: f.colorHex,
                seccionNombre: f.seccionNombre,
                gradoNumero: f.gradoNumero,
                aula: f.aula
            }));
    }
    async docentePorPersonaId(personaId) {
        const filas = await this.db.select({
            id: _schema.docentes.id
        }).from(_schema.docentes).where((0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.eq)(_schema.docentes.id, personaId))).limit(1);
        if (filas.length === 0) {
            return null;
        }
        return {
            id: filas[0].id
        };
    }
    async matriculaEstudiante(anioId, estudianteId) {
        const filas = await this.db.select({
            seccionId: _schema.matriculas.seccionId,
            estado: _schema.matriculas.estado
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioId), (0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.estudiantes.personaId, estudianteId)))).limit(1);
        if (filas.length === 0) {
            return null;
        }
        return {
            seccionId: filas[0].seccionId,
            estado: filas[0].estado
        };
    }
    async esApoderadoDeEstudiante(apoderadoPersonaId, estudianteId) {
        const filas = await this.db.select({
            estudianteId: _schema.estudianteApoderados.estudianteId
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, _schema.estudiantes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.apoderados.personaId, apoderadoPersonaId), (0, _drizzleorm.eq)(_schema.apoderados.id, apoderadoPersonaId)), (0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.estudiantes.personaId, estudianteId)))).limit(1);
        return filas.length > 0;
    }
    async infoSeccion(seccionId) {
        const filas = await this.db.select({
            gradoNombre: _schema.grados.nombre,
            seccionNombre: _schema.secciones.nombre,
            anio: _schema.aniosAcademicos.anio
        }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, _schema.aniosAcademicos.id)).where((0, _drizzleorm.eq)(_schema.secciones.id, seccionId)).limit(1);
        return filas[0] ?? null;
    }
    async listarSeccionesYBloquesDeAnio(anioId, filtros) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId)
        ];
        if (filtros?.gradoId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.secciones.gradoId, filtros.gradoId));
        }
        if (filtros?.seccionId) {
            condiciones.push((0, _drizzleorm.eq)(_schema.secciones.id, filtros.seccionId));
        }
        const filasSecciones = await this.db.select({
            seccionId: _schema.secciones.id,
            gradoId: _schema.secciones.gradoId,
            gradoNumero: _schema.grados.numero,
            gradoNombre: _schema.grados.nombre,
            seccionNombre: _schema.secciones.nombre
        }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre));
        if (filasSecciones.length === 0) {
            return [];
        }
        const seccionIds = filasSecciones.map((s)=>s.seccionId);
        const filasBloques = await this.db.select({
            ..._bloquequeryhelper.SELECT_BLOQUE_HORARIO,
            docenteId: _schema.docentes.id
        }).from(_schema.horarios).leftJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).leftJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).leftJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, _schema.docentes.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.inArray)(_schema.horarios.seccionId, seccionIds)).orderBy((0, _drizzleorm.asc)(_schema.horarios.diaSemana), (0, _drizzleorm.asc)(_schema.horarios.horaInicio));
        const bloquesPorSeccion = new Map();
        for (const fila of filasBloques){
            const lista = bloquesPorSeccion.get(fila.seccionId) ?? [];
            lista.push({
                ...(0, _bloquequeryhelper.mapearFilaABloqueResponse)(fila),
                docenteId: fila.docenteId
            });
            bloquesPorSeccion.set(fila.seccionId, lista);
        }
        return filasSecciones.map((sec)=>({
                ...sec,
                bloques: bloquesPorSeccion.get(sec.seccionId) ?? []
            }));
    }
    constructor(db){
        this.db = db;
    }
};
HorariosConsultaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], HorariosConsultaRepository);

//# sourceMappingURL=horarios-consulta.repository.js.map