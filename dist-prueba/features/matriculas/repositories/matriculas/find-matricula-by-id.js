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
    get findAnioById () {
        return findAnioById;
    },
    get findAnioParaMatricula () {
        return findAnioParaMatricula;
    },
    get findEstudianteById () {
        return findEstudianteById;
    },
    get findEstudiantePorCodigoODocumento () {
        return findEstudiantePorCodigoODocumento;
    },
    get findEstudiantesPorCodigosODocumentos () {
        return findEstudiantesPorCodigosODocumentos;
    },
    get findMatriculaByEstudianteYAnio () {
        return findMatriculaByEstudianteYAnio;
    },
    get findMatriculaById () {
        return findMatriculaById;
    },
    get findMatriculasDeEstudiantesEnAnio () {
        return findMatriculasDeEstudiantesEnAnio;
    },
    get findSeccionById () {
        return findSeccionById;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
async function findMatriculaById(deps, calls, id) {
    const [row] = await deps.db.select({
        id: _schema.matriculas.id,
        codigo: _schema.matriculas.codigo,
        fechaMatricula: _schema.matriculas.fechaMatricula,
        tipo: _schema.matriculas.tipo,
        estado: _schema.matriculas.estado,
        esRepitente: _schema.matriculas.esRepitente,
        colegioProcedencia: _schema.matriculas.colegioProcedencia,
        fechaRetiro: _schema.matriculas.fechaRetiro,
        motivoRetiro: _schema.matriculas.motivoRetiro,
        observaciones: _schema.matriculas.observaciones,
        creadoEn: _schema.matriculas.creadoEn,
        anioAcademicoId: _schema.matriculas.anioAcademicoId,
        anioNumero: _schema.aniosAcademicos.anio,
        gradoId: _schema.secciones.gradoId,
        gradoNumero: _schema.grados.numero,
        gradoNombre: _schema.grados.nombre,
        seccionId: _schema.matriculas.seccionId,
        seccionNombre: _schema.secciones.nombre,
        estudianteId: _schema.estudiantes.id,
        codigoEstudiante: _schema.estudiantes.codigo,
        estudianteEstado: _schema.estudiantes.estado,
        personaNombres: _schema.personas.nombres,
        personaApellidoPaterno: _schema.personas.apellidoPaterno,
        personaApellidoMaterno: _schema.personas.apellidoMaterno,
        personaTipoDocumento: _schema.personas.tipoDocumento,
        personaNumeroDocumento: _schema.personas.numeroDocumento
    }).from(_schema.matriculas).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, _schema.aniosAcademicos.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.matriculas.id, id)).limit(1);
    if (!row) return null;
    const apoderadosRows = await deps.db.select({
        id: _schema.apoderados.id,
        nombres: _schema.personas.nombres,
        apellidoPaterno: _schema.personas.apellidoPaterno,
        apellidoMaterno: _schema.personas.apellidoMaterno,
        tipoDocumento: _schema.personas.tipoDocumento,
        numeroDocumento: _schema.personas.numeroDocumento,
        telefono: _schema.personas.telefono,
        parentesco: _schema.estudianteApoderados.parentesco,
        esPrincipal: _schema.estudianteApoderados.esPrincipal
    }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.apoderados.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, row.estudianteId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn))).orderBy((0, _drizzleorm.desc)(_schema.estudianteApoderados.esPrincipal));
    return {
        ...calls.mapToResponseDto(row),
        apoderados: apoderadosRows.map((a)=>({
                id: a.id,
                nombreCompleto: [
                    a.apellidoPaterno,
                    a.apellidoMaterno,
                    a.nombres
                ].filter(Boolean).join(" "),
                tipoDocumento: a.tipoDocumento,
                numeroDocumento: a.numeroDocumento,
                parentesco: a.parentesco,
                telefono: a.telefono ?? null,
                esPrincipal: a.esPrincipal
            }))
    };
}
async function findMatriculaByEstudianteYAnio(deps, estudianteId, anioAcademicoId) {
    const [row] = await deps.db.select({
        id: _schema.matriculas.id,
        codigo: _schema.matriculas.codigo,
        estado: _schema.matriculas.estado
    }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId))).limit(1);
    return row ?? null;
}
async function findEstudianteById(deps, estudianteId) {
    const [row] = await deps.db.select({
        id: _schema.estudiantes.id,
        personaId: _schema.estudiantes.personaId,
        codigo: _schema.estudiantes.codigo,
        estado: _schema.estudiantes.estado,
        nombres: _schema.personas.nombres,
        apellidoPaterno: _schema.personas.apellidoPaterno,
        apellidoMaterno: _schema.personas.apellidoMaterno,
        numeroDocumento: _schema.personas.numeroDocumento,
        tipoDocumento: _schema.personas.tipoDocumento
    }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.estudiantes.id, estudianteId)).limit(1);
    return row ?? null;
}
async function findSeccionById(deps, seccionId) {
    const [row] = await deps.db.select({
        id: _schema.secciones.id,
        anioAcademicoId: _schema.secciones.anioAcademicoId,
        anioNumero: _schema.aniosAcademicos.anio,
        gradoId: _schema.secciones.gradoId,
        gradoNumero: _schema.grados.numero,
        gradoNombre: _schema.grados.nombre,
        nombre: _schema.secciones.nombre,
        vacantes: _schema.secciones.vacantes,
        estado: _schema.secciones.estado,
        matriculadosCount: (0, _drizzleorm.count)((0, _drizzleorm.sql)`CASE WHEN ${_schema.matriculas.estado} = 'matriculado' THEN 1 END`)
    }).from(_schema.secciones).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, _schema.aniosAcademicos.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).where((0, _drizzleorm.eq)(_schema.secciones.id, seccionId)).groupBy(_schema.secciones.id, _schema.aniosAcademicos.anio, _schema.grados.numero, _schema.grados.nombre).limit(1);
    if (!row) return null;
    const matriculados = Number(row.matriculadosCount ?? 0);
    return {
        id: row.id,
        anioAcademicoId: row.anioAcademicoId,
        anioNumero: row.anioNumero,
        gradoId: row.gradoId,
        gradoNumero: row.gradoNumero,
        gradoNombre: row.gradoNombre,
        nombre: row.nombre,
        vacantes: row.vacantes,
        estado: row.estado,
        matriculadosCount: matriculados,
        vacantesDisponibles: Math.max(0, row.vacantes - matriculados)
    };
}
async function findAnioById(deps, anioId) {
    const [row] = await deps.db.select({
        id: _schema.aniosAcademicos.id,
        anio: _schema.aniosAcademicos.anio,
        estado: _schema.aniosAcademicos.estado
    }).from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, anioId)).limit(1);
    return row ?? null;
}
async function findAnioParaMatricula(deps, calls, anioId) {
    if (anioId) {
        return calls.findAnioById(anioId);
    }
    const [enCurso] = await deps.db.select({
        id: _schema.aniosAcademicos.id,
        anio: _schema.aniosAcademicos.anio,
        estado: _schema.aniosAcademicos.estado
    }).from(_schema.aniosAcademicos).where((0, _drizzleorm.sql)`${_schema.aniosAcademicos.estado} IN ('en_curso', 'reabierto')`).orderBy((0, _drizzleorm.desc)(_schema.aniosAcademicos.anio)).limit(1);
    if (enCurso) return enCurso;
    const [planificado] = await deps.db.select({
        id: _schema.aniosAcademicos.id,
        anio: _schema.aniosAcademicos.anio,
        estado: _schema.aniosAcademicos.estado
    }).from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "planificado")).orderBy((0, _drizzleorm.desc)(_schema.aniosAcademicos.anio)).limit(1);
    return planificado ?? null;
}
async function findEstudiantePorCodigoODocumento(calls, identificador) {
    const limpio = identificador.trim();
    if (!limpio) return null;
    const lista = await calls.findEstudiantesPorCodigosODocumentos([
        limpio
    ]);
    return lista[0] ?? null;
}
async function findEstudiantesPorCodigosODocumentos(deps, identificadores) {
    const unicos = Array.from(new Set(identificadores.map((i)=>i.trim()).filter(Boolean)));
    if (unicos.length === 0) return [];
    return deps.db.select({
        id: _schema.estudiantes.id,
        personaId: _schema.estudiantes.personaId,
        codigo: _schema.estudiantes.codigo,
        estado: _schema.estudiantes.estado,
        nombres: _schema.personas.nombres,
        apellidoPaterno: _schema.personas.apellidoPaterno,
        apellidoMaterno: _schema.personas.apellidoMaterno,
        numeroDocumento: _schema.personas.numeroDocumento,
        tipoDocumento: _schema.personas.tipoDocumento
    }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn), (0, _drizzleorm.or)((0, _drizzleorm.inArray)(_schema.estudiantes.codigo, unicos), (0, _drizzleorm.inArray)(_schema.personas.numeroDocumento, unicos))));
}
async function findMatriculasDeEstudiantesEnAnio(deps, estudianteIds, anioAcademicoId) {
    const unicos = Array.from(new Set(estudianteIds.filter(Boolean)));
    if (unicos.length === 0) return [];
    return deps.db.select({
        estudianteId: _schema.matriculas.estudianteId,
        id: _schema.matriculas.id,
        codigo: _schema.matriculas.codigo,
        estado: _schema.matriculas.estado
    }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.inArray)(_schema.matriculas.estudianteId, unicos)));
}

//# sourceMappingURL=find-matricula-by-id.js.map