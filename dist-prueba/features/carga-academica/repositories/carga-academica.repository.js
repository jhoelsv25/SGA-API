"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargaAcademicaRepository", {
    enumerable: true,
    get: function() {
        return CargaAcademicaRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _utils = require("../utils");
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
let CargaAcademicaRepository = class CargaAcademicaRepository {
    async findCursoSeccionById(id) {
        const rows = await this.db.select({
            id: _schema.cursosSeccion.id,
            seccionId: _schema.cursosSeccion.seccionId,
            cursoId: _schema.cursosSeccion.cursoId,
            cursoNombre: _schema.cursos.nombre,
            docenteId: _schema.cursosSeccion.docenteId,
            horasPlan: (0, _drizzleorm.sql)`COALESCE(${_schema.planEstudios.horasSemanales}, 0)`.mapWith(Number),
            anioAcademicoId: _schema.secciones.anioAcademicoId,
            seccionEstado: _schema.secciones.estado
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).leftJoin(_schema.planEstudios, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, _schema.secciones.gradoId), (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursosSeccion.cursoId), (0, _drizzleorm.eq)(_schema.planEstudios.activo, true))).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, id)).limit(1);
        if (rows.length === 0) return null;
        return rows[0];
    }
    async findBySeccion(seccionId) {
        const payload = {
            seccionId
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_carga_seccion(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado?.items ?? [];
    }
    async findCargaItemById(id) {
        const rows = await this.db.select({
            id: _schema.cursosSeccion.id,
            cursoId: _schema.cursosSeccion.cursoId,
            cursoNombre: _schema.cursos.nombre,
            colorHex: _schema.cursos.colorHex,
            horasPlan: (0, _drizzleorm.sql)`COALESCE(${_schema.planEstudios.horasSemanales}, 0)`.mapWith(Number),
            horasHorario: (0, _drizzleorm.sql)`COALESCE((
          SELECT SUM(
            ROUND(
              EXTRACT(EPOCH FROM (${_schema.horarios.horaFin}::time - ${_schema.horarios.horaInicio}::time)) / 2700
            )
          )::int
          FROM ${_schema.horarios}
          WHERE ${_schema.horarios.cursoSeccionId} = ${_schema.cursosSeccion.id}
            AND ${_schema.horarios.tipoBloque} = 'clase'
        ), 0)`.mapWith(Number),
            docenteId: _schema.docentes.id,
            docenteCodigo: _schema.docentes.codigo,
            docentePersonaNombres: _schema.personas.nombres,
            docentePersonaApellidoPaterno: _schema.personas.apellidoPaterno,
            docentePersonaApellidoMaterno: _schema.personas.apellidoMaterno
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).leftJoin(_schema.planEstudios, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, _schema.secciones.gradoId), (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursosSeccion.cursoId), (0, _drizzleorm.eq)(_schema.planEstudios.activo, true))).leftJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, _schema.docentes.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, id)).limit(1);
        if (rows.length === 0) return null;
        const row = rows[0];
        return {
            id: row.id,
            cursoId: row.cursoId,
            cursoNombre: row.cursoNombre,
            colorHex: row.colorHex,
            horasPlan: row.horasPlan,
            horasHorario: row.horasHorario,
            docente: row.docenteId && row.docenteCodigo ? {
                id: row.docenteId,
                codigo: row.docenteCodigo,
                nombreCompleto: (0, _utils.formatearNombreCompleto)(row.docentePersonaNombres, row.docentePersonaApellidoPaterno, row.docentePersonaApellidoMaterno)
            } : null
        };
    }
    async updateDocente(id, docenteId) {
        await this.db.update(_schema.cursosSeccion).set({
            docenteId,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, id));
        const actualizado = await this.findCargaItemById(id);
        if (!actualizado) {
            throw new Error("No se pudo recuperar el curso-sección actualizado.");
        }
        return actualizado;
    }
    async horasAsignadasDocente(anioId, docenteId, exceptoCursoSeccionId) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId),
            (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId)
        ];
        if (exceptoCursoSeccionId) {
            condiciones.push((0, _drizzleorm.ne)(_schema.cursosSeccion.id, exceptoCursoSeccionId));
        }
        const rows = await this.db.select({
            total: (0, _drizzleorm.sql)`COALESCE(SUM(${_schema.planEstudios.horasSemanales})::int, 0)`.mapWith(Number)
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.planEstudios, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, _schema.secciones.gradoId), (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursosSeccion.cursoId), (0, _drizzleorm.eq)(_schema.planEstudios.activo, true))).where((0, _drizzleorm.and)(...condiciones));
        return rows[0]?.total ?? 0;
    }
    async findByDocente(anioId, docenteId) {
        const rows = await this.db.select({
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            seccionId: _schema.secciones.id,
            gradoNumero: _schema.grados.numero,
            seccionNombre: _schema.secciones.nombre,
            horas: (0, _drizzleorm.sql)`COALESCE(${_schema.planEstudios.horasSemanales}, 0)`.mapWith(Number)
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).innerJoin(_schema.planEstudios, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, _schema.secciones.gradoId), (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursosSeccion.cursoId), (0, _drizzleorm.eq)(_schema.planEstudios.activo, true))).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId), (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId))).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre), (0, _drizzleorm.asc)(_schema.cursos.nombre));
        return rows.map((r)=>({
                cursoSeccionId: r.cursoSeccionId,
                cursoNombre: r.cursoNombre,
                seccionId: r.seccionId,
                gradoNumero: r.gradoNumero,
                seccionNombre: r.seccionNombre,
                horas: r.horas
            }));
    }
    constructor(db){
        this.db = db;
    }
};
CargaAcademicaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CargaAcademicaRepository);

//# sourceMappingURL=carga-academica.repository.js.map