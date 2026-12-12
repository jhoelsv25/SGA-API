"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionAcademicaRepository", {
    enumerable: true,
    get: function() {
        return ImportacionAcademicaRepository;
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
let ImportacionAcademicaRepository = class ImportacionAcademicaRepository {
    async findAnioParaImportacion(anioAcademicoId) {
        if (anioAcademicoId) {
            const [row] = await this.db.select({
                id: _schema.aniosAcademicos.id,
                anio: _schema.aniosAcademicos.anio,
                estado: _schema.aniosAcademicos.estado
            }).from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, anioAcademicoId)).limit(1);
            return row ?? null;
        }
        const rows = await this.db.select({
            id: _schema.aniosAcademicos.id,
            anio: _schema.aniosAcademicos.anio,
            estado: _schema.aniosAcademicos.estado
        }).from(_schema.aniosAcademicos).where((0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "en_curso"), (0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "reabierto"), (0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "planificado")));
        return rows.find((r)=>r.estado === "en_curso") ?? rows.find((r)=>r.estado === "reabierto") ?? rows.find((r)=>r.estado === "planificado") ?? null;
    }
    async listarSeccionesActivasConTutor(anioAcademicoId) {
        return this.db.select({
            id: _schema.secciones.id,
            anioAcademicoId: _schema.secciones.anioAcademicoId,
            gradoId: _schema.secciones.gradoId,
            gradoNumero: _schema.grados.numero,
            gradoNombre: _schema.grados.nombre,
            nombre: _schema.secciones.nombre,
            tutorId: _schema.secciones.tutorId,
            estado: _schema.secciones.estado
        }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"))).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre));
    }
    async listarCursosActivos() {
        const rows = await this.db.select({
            id: _schema.cursos.id,
            codigo: _schema.cursos.codigo,
            nombre: _schema.cursos.nombre,
            areaCurricular: _schema.cursos.areaCurricular
        }).from(_schema.cursos).where((0, _drizzleorm.isNull)(_schema.cursos.eliminadoEn)).orderBy((0, _drizzleorm.asc)(_schema.cursos.nombre));
        return rows.map((r)=>({
                ...r,
                activo: true
            }));
    }
    async listarDocentesConPersona() {
        return this.db.select({
            id: _schema.docentes.id,
            codigo: _schema.docentes.codigo,
            estado: _schema.docentes.estado,
            numeroDocumento: _schema.personas.numeroDocumento,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            nombres: _schema.personas.nombres
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
    }
    async listarPlanEstudios() {
        return this.db.select({
            id: _schema.planEstudios.id,
            gradoId: _schema.planEstudios.gradoId,
            cursoId: _schema.planEstudios.cursoId,
            horasSemanales: _schema.planEstudios.horasSemanales,
            activo: _schema.planEstudios.activo
        }).from(_schema.planEstudios);
    }
    async listarCursosSeccionDeAnio(anioAcademicoId) {
        return this.db.select({
            id: _schema.cursosSeccion.id,
            seccionId: _schema.cursosSeccion.seccionId,
            cursoId: _schema.cursosSeccion.cursoId,
            docenteId: _schema.cursosSeccion.docenteId
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).where((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId));
    }
    async listarHorariosDeAnio(anioAcademicoId) {
        return this.db.select({
            id: _schema.horarios.id,
            seccionId: _schema.horarios.seccionId,
            cursoSeccionId: _schema.horarios.cursoSeccionId,
            diaSemana: _schema.horarios.diaSemana,
            horaInicio: _schema.horarios.horaInicio,
            horaFin: _schema.horarios.horaFin,
            tipoBloque: _schema.horarios.tipoBloque,
            aula: _schema.horarios.aula,
            gradoNumero: _schema.grados.numero,
            seccionNombre: _schema.secciones.nombre,
            docenteId: _schema.cursosSeccion.docenteId
        }).from(_schema.horarios).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.horarios.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).where((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId)).orderBy((0, _drizzleorm.asc)(_schema.horarios.diaSemana), (0, _drizzleorm.asc)(_schema.horarios.horaInicio));
    }
    async asegurarPlanEstudios(gradoId, cursoId, horasSemanales) {
        await this.db.insert(_schema.planEstudios).values({
            gradoId,
            cursoId,
            horasSemanales,
            activo: true
        }).onConflictDoUpdate({
            target: [
                _schema.planEstudios.gradoId,
                _schema.planEstudios.cursoId
            ],
            set: {
                horasSemanales,
                activo: true
            }
        });
    }
    async asegurarYAsignarCursoSeccion(seccionId, cursoId, docenteId) {
        const [existente] = await this.db.select({
            id: _schema.cursosSeccion.id,
            docenteId: _schema.cursosSeccion.docenteId
        }).from(_schema.cursosSeccion).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, cursoId))).limit(1);
        if (existente) {
            await this.db.update(_schema.cursosSeccion).set({
                docenteId,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, existente.id));
            return {
                id: existente.id,
                anteriorDocenteId: existente.docenteId
            };
        }
        const [creado] = await this.db.insert(_schema.cursosSeccion).values({
            seccionId,
            cursoId,
            docenteId
        }).returning({
            id: _schema.cursosSeccion.id
        });
        return {
            id: creado.id,
            anteriorDocenteId: null
        };
    }
    async asignarTutorSeccionSiLibre(_anioAcademicoId, seccionId, docenteId) {
        await this.db.update(_schema.secciones).set({
            tutorId: docenteId,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.secciones.id, seccionId));
        return true;
    }
    async insertarBloqueHorario(data) {
        const [creado] = await this.db.insert(_schema.horarios).values({
            seccionId: data.seccionId,
            cursoSeccionId: data.cursoSeccionId,
            diaSemana: data.diaSemana,
            horaInicio: data.horaInicio,
            horaFin: data.horaFin,
            tipoBloque: data.tipoBloque,
            aula: data.aula
        }).returning({
            id: _schema.horarios.id
        });
        return creado.id;
    }
    constructor(db){
        this.db = db;
    }
};
ImportacionAcademicaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ImportacionAcademicaRepository);

//# sourceMappingURL=importacion-academica.repository.js.map