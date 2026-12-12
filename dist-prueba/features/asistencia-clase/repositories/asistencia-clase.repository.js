"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaClaseRepository", {
    enumerable: true,
    get: function() {
        return AsistenciaClaseRepository;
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
const nombreCompletoSql = (0, _drizzleorm.sql)`TRIM(${_schema.personas.apellidoPaterno} || ' ' || COALESCE(${_schema.personas.apellidoMaterno}, '') || ', ' || ${_schema.personas.nombres})`;
function siguienteDia(fecha) {
    const [a, m, d] = fecha.split("-").map(Number);
    return new Date(Date.UTC(a, m - 1, d + 1)).toISOString().slice(0, 10);
}
let AsistenciaClaseRepository = class AsistenciaClaseRepository {
    async findSesion(sesionId) {
        const [fila] = await this.db.select({
            id: _schema.sesionesClase.id,
            fecha: _schema.sesionesClase.fecha,
            docenteId: _schema.sesionesClase.docenteId,
            firmadaInicioEn: _schema.sesionesClase.firmadaInicioEn,
            seccionId: _schema.horarios.seccionId,
            seccionNombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
            tutorId: _schema.secciones.tutorId,
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre
        }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.eq)(_schema.sesionesClase.id, sesionId)).limit(1);
        return fila ?? null;
    }
    async findDocenteIdPorPersona(personaId) {
        const [fila] = await this.db.select({
            id: _schema.docentes.id
        }).from(_schema.docentes).where((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId)).limit(1);
        return fila?.id ?? null;
    }
    async listarEstudiantesDeSesion(sesion) {
        const filas = await this.db.select({
            matriculaId: _schema.matriculas.id,
            estudianteId: _schema.estudiantes.id,
            nombreCompleto: nombreCompletoSql,
            fotoUrl: _schema.personas.fotoUrl,
            asistenciaId: _schema.asistenciasEstudiante.id,
            estado: _schema.asistenciasEstudiante.estado,
            justificacion: _schema.asistenciasEstudiante.justificacion,
            noMarcoIngreso: (0, _drizzleorm.sql)`NOT EXISTS (
          SELECT 1 FROM ${_schema.marcaciones} mar
          WHERE mar.persona_id = ${_schema.personas.id} AND mar.tipo = 'entrada'
            AND mar.fecha_hora >= ${`${sesion.fecha} 00:00:00`}::timestamp
            AND mar.fecha_hora < ${`${siguienteDia(sesion.fecha)} 00:00:00`}::timestamp)`
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).leftJoin(_schema.asistenciasEstudiante, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.asistenciasEstudiante.matriculaId, _schema.matriculas.id), (0, _drizzleorm.eq)(_schema.asistenciasEstudiante.cursoSeccionId, sesion.cursoSeccionId), (0, _drizzleorm.eq)(_schema.asistenciasEstudiante.fecha, sesion.fecha))).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, sesion.seccionId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
        return filas.map((f)=>({
                ...f,
                estado: f.estado ?? "presente"
            }));
    }
    async guardarAsistencia(sesion, registros, actorId) {
        if (registros.length === 0) return;
        await this.db.transaction(async (tx)=>{
            await tx.insert(_schema.asistenciasEstudiante).values(registros.map((r)=>({
                    matriculaId: r.matriculaId,
                    cursoSeccionId: sesion.cursoSeccionId,
                    fecha: sesion.fecha,
                    estado: r.estado,
                    registradoPorId: actorId
                }))).onConflictDoUpdate({
                target: [
                    _schema.asistenciasEstudiante.matriculaId,
                    _schema.asistenciasEstudiante.cursoSeccionId,
                    _schema.asistenciasEstudiante.fecha
                ],
                set: {
                    estado: (0, _drizzleorm.sql)`excluded.estado`,
                    registradoPorId: actorId,
                    actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
                }
            });
        });
    }
    async findRegistro(id) {
        const [fila] = await this.db.select({
            id: _schema.asistenciasEstudiante.id,
            estado: _schema.asistenciasEstudiante.estado,
            matriculaId: _schema.asistenciasEstudiante.matriculaId,
            cursoSeccionId: _schema.asistenciasEstudiante.cursoSeccionId,
            fecha: _schema.asistenciasEstudiante.fecha,
            seccionId: _schema.cursosSeccion.seccionId,
            tutorId: _schema.secciones.tutorId
        }).from(_schema.asistenciasEstudiante).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.asistenciasEstudiante.cursoSeccionId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).where((0, _drizzleorm.eq)(_schema.asistenciasEstudiante.id, id)).limit(1);
        return fila ? {
            ...fila,
            estado: fila.estado
        } : null;
    }
    async justificarFalta(id, motivo, documentoUrl, actorId) {
        await this.db.update(_schema.asistenciasEstudiante).set({
            estado: "falta_justificada",
            justificacion: motivo,
            documentoUrl,
            registradoPorId: actorId,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.asistenciasEstudiante.id, id));
    }
    async findEstudiante(estudianteId) {
        const [fila] = await this.db.select({
            id: _schema.estudiantes.id,
            personaId: _schema.estudiantes.personaId,
            nombreCompleto: nombreCompletoSql
        }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.eq)(_schema.estudiantes.id, estudianteId)).limit(1);
        return fila ?? null;
    }
    async esApoderadoDe(personaId, estudianteId) {
        const [fila] = await this.db.select({
            id: _schema.apoderados.id
        }).from(_schema.apoderados).innerJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, personaId), (0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, estudianteId))).limit(1);
        return Boolean(fila);
    }
    async estudiantesVinculados(personaId) {
        const seccionActual = (0, _drizzleorm.sql)`(
      SELECT g.numero || '.° ' || s.nombre
      FROM ${_schema.matriculas} m
      JOIN ${_schema.secciones} s ON s.id = m.seccion_id
      JOIN ${_schema.grados} g ON g.id = s.grado_id
      JOIN ${_schema.aniosAcademicos} a ON a.id = m.anio_academico_id
      WHERE m.estudiante_id = ${_schema.estudiantes.id} AND m.estado = 'matriculado'
      ORDER BY a.fecha_fin DESC LIMIT 1)`;
        const propios = await this.db.select({
            estudianteId: _schema.estudiantes.id,
            nombreCompleto: nombreCompletoSql,
            seccion: seccionActual
        }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId));
        const hijos = await this.db.select({
            estudianteId: _schema.estudiantes.id,
            nombreCompleto: nombreCompletoSql,
            seccion: seccionActual
        }).from(_schema.apoderados).innerJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.eq)(_schema.apoderados.personaId, personaId));
        return [
            ...propios,
            ...hijos
        ];
    }
    async matriculaParaConsulta(estudianteId, desde, hasta) {
        const [fila] = await this.db.select({
            id: _schema.matriculas.id,
            seccionId: _schema.matriculas.seccionId,
            seccionNombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
            tutorId: _schema.secciones.tutorId,
            anioAcademicoId: _schema.matriculas.anioAcademicoId,
            fechaMatricula: _schema.matriculas.fechaMatricula,
            fechaRetiro: _schema.matriculas.fechaRetiro,
            estado: _schema.matriculas.estado
        }).from(_schema.matriculas).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.matriculas.anioAcademicoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, estudianteId), (0, _drizzleorm.sql)`${_schema.aniosAcademicos.fechaInicio} <= ${hasta}`, (0, _drizzleorm.sql)`${_schema.aniosAcademicos.fechaFin} >= ${desde}`)).orderBy((0, _drizzleorm.sql)`${_schema.aniosAcademicos.fechaFin} DESC`).limit(1);
        return fila ?? null;
    }
    async entradasDePersonas(personaIds, desde, hasta) {
        if (personaIds.length === 0) return [];
        const filas = await this.db.select({
            personaId: _schema.marcaciones.personaId,
            fecha: (0, _drizzleorm.sql)`to_char(${_schema.marcaciones.fechaHora}, 'YYYY-MM-DD')`,
            hora: (0, _drizzleorm.sql)`to_char(${_schema.marcaciones.fechaHora}, 'HH24:MI')`,
            resultado: _schema.marcaciones.resultado,
            minutosTardanza: _schema.marcaciones.minutosTardanza,
            justificada: _schema.marcaciones.justificada
        }).from(_schema.marcaciones).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.marcaciones.personaId, personaIds), (0, _drizzleorm.eq)(_schema.marcaciones.tipo, "entrada"), (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} >= ${`${desde} 00:00:00`}::timestamp`, (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} < ${`${siguienteDia(hasta)} 00:00:00`}::timestamp`)).orderBy((0, _drizzleorm.asc)(_schema.marcaciones.fechaHora));
        return filas.map((f)=>({
                ...f,
                resultado: f.resultado
            }));
    }
    async suspensiones(anioAcademicoId, desde, hasta) {
        return this.db.select({
            fechaInicio: _schema.calendarioEventos.fechaInicio,
            fechaFin: _schema.calendarioEventos.fechaFin
        }).from(_schema.calendarioEventos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.calendarioEventos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.calendarioEventos.suspendeClases, true), (0, _drizzleorm.sql)`${_schema.calendarioEventos.fechaInicio} <= ${hasta}`, (0, _drizzleorm.sql)`${_schema.calendarioEventos.fechaFin} >= ${desde}`));
    }
    async asistenciaPorCurso(matriculaIds, desde, hasta) {
        if (matriculaIds.length === 0) return [];
        const filas = await this.db.select({
            id: _schema.asistenciasEstudiante.id,
            matriculaId: _schema.asistenciasEstudiante.matriculaId,
            cursoSeccionId: _schema.asistenciasEstudiante.cursoSeccionId,
            cursoNombre: _schema.cursos.nombre,
            fecha: _schema.asistenciasEstudiante.fecha,
            estado: _schema.asistenciasEstudiante.estado,
            justificacion: _schema.asistenciasEstudiante.justificacion
        }).from(_schema.asistenciasEstudiante).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.asistenciasEstudiante.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.asistenciasEstudiante.matriculaId, matriculaIds), (0, _drizzleorm.sql)`${_schema.asistenciasEstudiante.fecha} >= ${desde}`, (0, _drizzleorm.sql)`${_schema.asistenciasEstudiante.fecha} <= ${hasta}`)).orderBy((0, _drizzleorm.asc)(_schema.cursos.nombre), (0, _drizzleorm.asc)(_schema.asistenciasEstudiante.fecha));
        return filas.map((f)=>({
                ...f,
                estado: f.estado
            }));
    }
    /** Secciones del año; con tutorId solo las que ese docente tutoriza. */ async seccionesConsultables(anioAcademicoId, tutorId) {
        return this.db.select({
            id: _schema.secciones.id,
            nombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`
        }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId), tutorId ? (0, _drizzleorm.eq)(_schema.secciones.tutorId, tutorId) : undefined)).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre));
    }
    async findSeccion(seccionId) {
        const [fila] = await this.db.select({
            id: _schema.secciones.id,
            nombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
            tutorId: _schema.secciones.tutorId,
            anioAcademicoId: _schema.secciones.anioAcademicoId
        }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.eq)(_schema.secciones.id, seccionId)).limit(1);
        return fila ?? null;
    }
    async matriculasDeSeccion(seccionId) {
        return this.db.select({
            matriculaId: _schema.matriculas.id,
            estudianteId: _schema.estudiantes.id,
            personaId: _schema.personas.id,
            nombreCompleto: nombreCompletoSql,
            fechaMatricula: _schema.matriculas.fechaMatricula,
            fechaRetiro: _schema.matriculas.fechaRetiro
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "retirado",
            "trasladado"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
    }
    async findApoderadosUsuariosDeMatriculas(matriculaIds) {
        if (matriculaIds.length === 0) return [];
        return this.db.select({
            matriculaId: _schema.matriculas.id,
            usuarioId: _schema.usuarios.id,
            estudianteNombre: nombreCompletoSql
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).innerJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.apoderados.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.matriculas.id, matriculaIds), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
    }
    constructor(db){
        this.db = db;
    }
};
AsistenciaClaseRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AsistenciaClaseRepository);

//# sourceMappingURL=asistencia-clase.repository.js.map