"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get deducirPeriodoId () {
        return deducirPeriodoId;
    },
    get esApoderadoDeEstudiante () {
        return esApoderadoDeEstudiante;
    },
    get esDocenteDeSeccion () {
        return esDocenteDeSeccion;
    },
    get esEstudianteDeMatricula () {
        return esEstudianteDeMatricula;
    },
    get esTutorDeSeccion () {
        return esTutorDeSeccion;
    },
    get obtenerInfoMatricula () {
        return obtenerInfoMatricula;
    },
    get obtenerMatriculasDeUsuario () {
        return obtenerMatriculasDeUsuario;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
async function obtenerInfoMatricula(deps, matriculaId) {
    const rows = await deps.db.select({
        matriculaId: _schema.matriculas.id,
        anioAcademicoId: _schema.matriculas.anioAcademicoId,
        estudianteId: _schema.estudiantes.id,
        codigoEstudiante: _schema.estudiantes.codigo,
        estudiantePersonaId: _schema.estudiantes.personaId,
        nombre: _schema.personas.nombres,
        apellidoPaterno: _schema.personas.apellidoPaterno,
        apellidoMaterno: _schema.personas.apellidoMaterno,
        seccionId: _schema.matriculas.seccionId,
        gradoId: _schema.secciones.gradoId,
        tutorDocenteId: _schema.secciones.tutorId
    }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).where((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId)).limit(1);
    if (!rows.length) return null;
    const row = rows[0];
    // Obtener usuarioId del estudiante
    const estUser = await deps.db.select({
        usuarioId: _schema.usuarios.id
    }).from(_schema.usuarios).where((0, _drizzleorm.eq)(_schema.usuarios.personaId, row.estudiantePersonaId)).limit(1);
    // Obtener usuarioId del tutor
    let tutorUsuarioId;
    if (row.tutorDocenteId) {
        const tutorRows = await deps.db.select({
            usuarioId: _schema.usuarios.id
        }).from(_schema.docentes).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.usuarios.personaId)).where((0, _drizzleorm.eq)(_schema.docentes.id, row.tutorDocenteId)).limit(1);
        if (tutorRows.length) tutorUsuarioId = tutorRows[0].usuarioId;
    }
    // Obtener apoderado principal del estudiante
    let apoderadoPrincipalUsuarioId;
    let apoderadoPrincipalNombre;
    const apodRows = await deps.db.select({
        usuarioId: _schema.usuarios.id,
        nombres: _schema.personas.nombres,
        apellidoPaterno: _schema.personas.apellidoPaterno,
        apellidoMaterno: _schema.personas.apellidoMaterno
    }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.apoderados.personaId, _schema.personas.id)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, row.estudianteId), (0, _drizzleorm.eq)(_schema.estudianteApoderados.esPrincipal, true))).limit(1);
    if (apodRows.length) {
        apoderadoPrincipalUsuarioId = apodRows[0].usuarioId;
        apoderadoPrincipalNombre = `${apodRows[0].nombres} ${apodRows[0].apellidoPaterno} ${apodRows[0].apellidoMaterno || ""}`.trim();
    }
    const nombreCompleto = `${row.nombre} ${row.apellidoPaterno} ${row.apellidoMaterno || ""}`.trim();
    return {
        matriculaId: row.matriculaId,
        estudianteId: row.estudianteId,
        estudianteUsuarioId: estUser.length ? estUser[0].usuarioId : undefined,
        nombreCompleto,
        codigoEstudiante: row.codigoEstudiante,
        seccionId: row.seccionId,
        gradoId: row.gradoId,
        tutorUsuarioId,
        apoderadoPrincipalUsuarioId,
        apoderadoPrincipalNombre
    };
}
async function esDocenteDeSeccion(deps, usuarioId, seccionId) {
    const docRows = await deps.db.select({
        docenteId: _schema.docentes.id
    }).from(_schema.usuarios).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId)).limit(1);
    if (!docRows.length) return false;
    const docenteId = docRows[0].docenteId;
    // Verificar si es tutor
    const secRows = await deps.db.select({
        id: _schema.secciones.id
    }).from(_schema.secciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.id, seccionId), (0, _drizzleorm.eq)(_schema.secciones.tutorId, docenteId))).limit(1);
    if (secRows.length) return true;
    // Verificar si dicta algún curso en la sección
    const cursoRows = await deps.db.select({
        id: _schema.cursosSeccion.id
    }).from(_schema.cursosSeccion).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId))).limit(1);
    return cursoRows.length > 0;
}
async function esTutorDeSeccion(deps, usuarioId, seccionId) {
    const docRows = await deps.db.select({
        docenteId: _schema.docentes.id
    }).from(_schema.usuarios).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId)).limit(1);
    if (!docRows.length) return false;
    const secRows = await deps.db.select({
        id: _schema.secciones.id
    }).from(_schema.secciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.id, seccionId), (0, _drizzleorm.eq)(_schema.secciones.tutorId, docRows[0].docenteId))).limit(1);
    return secRows.length > 0;
}
async function esApoderadoDeEstudiante(deps, usuarioId, matriculaId) {
    const rows = await deps.db.select({
        estudianteId: _schema.matriculas.estudianteId
    }).from(_schema.matriculas).where((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId)).limit(1);
    if (!rows.length) return false;
    const estudianteId = rows[0].estudianteId;
    const apodRows = await deps.db.select({
        id: _schema.estudianteApoderados.apoderadoId
    }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.apoderados.personaId, _schema.usuarios.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId))).limit(1);
    return apodRows.length > 0;
}
async function esEstudianteDeMatricula(deps, usuarioId, matriculaId) {
    const rows = await deps.db.select({
        personaId: _schema.estudiantes.personaId
    }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).where((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId)).limit(1);
    if (!rows.length) return false;
    const userRows = await deps.db.select({
        id: _schema.usuarios.id
    }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId), (0, _drizzleorm.eq)(_schema.usuarios.personaId, rows[0].personaId))).limit(1);
    return userRows.length > 0;
}
async function obtenerMatriculasDeUsuario(deps, usuarioId, rol) {
    if (rol === "estudiante") {
        const rows = await deps.db.select({
            matriculaId: _schema.matriculas.id
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.usuarios.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).orderBy((0, _drizzleorm.desc)(_schema.matriculas.creadoEn));
        return rows.map((r)=>r.matriculaId);
    }
    const rows = await deps.db.select({
        matriculaId: _schema.matriculas.id
    }).from(_schema.matriculas).innerJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudianteApoderados.estudianteId)).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.apoderados.personaId, _schema.usuarios.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
        "matriculado",
        "vigente"
    ]))).orderBy((0, _drizzleorm.desc)(_schema.matriculas.creadoEn));
    return rows.map((r)=>r.matriculaId);
}
async function deducirPeriodoId(deps, matriculaId, fecha) {
    const matRows = await deps.db.select({
        anioAcademicoId: _schema.matriculas.anioAcademicoId
    }).from(_schema.matriculas).where((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId)).limit(1);
    if (!matRows.length) {
        throw new Error("Matrícula no encontrada");
    }
    const anioId = matRows[0].anioAcademicoId;
    // Buscar periodo que contenga la fecha
    const periodos = await deps.db.select({
        id: _schema.periodosAcademicos.id
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId), (0, _drizzleorm.lte)(_schema.periodosAcademicos.fechaInicio, fecha), (0, _drizzleorm.gte)(_schema.periodosAcademicos.fechaFin, fecha))).limit(1);
    if (periodos.length) return periodos[0].id;
    // Fallback: periodo en curso
    const enCurso = await deps.db.select({
        id: _schema.periodosAcademicos.id
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId), (0, _drizzleorm.eq)(_schema.periodosAcademicos.estado, "en_curso"))).limit(1);
    if (enCurso.length) return enCurso[0].id;
    // Fallback: primer periodo del año
    const primerPeriodo = await deps.db.select({
        id: _schema.periodosAcademicos.id
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId)).orderBy(_schema.periodosAcademicos.numero).limit(1);
    if (!primerPeriodo.length) {
        throw new Error("No existen periodos académicos configurados para el año lectivo.");
    }
    return primerPeriodo[0].id;
}

//# sourceMappingURL=obtener-info-matricula.js.map