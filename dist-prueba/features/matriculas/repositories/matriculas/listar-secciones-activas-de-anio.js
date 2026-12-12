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
    get actualizarEstadoEstudiante () {
        return actualizarEstadoEstudiante;
    },
    get countMatriculadosActivosEnSeccion () {
        return countMatriculadosActivosEnSeccion;
    },
    get create () {
        return create;
    },
    get deleteRecord () {
        return deleteRecord;
    },
    get egresarEstudianteYDesactivarCredenciales () {
        return egresarEstudianteYDesactivarCredenciales;
    },
    get getNextCorrelativo () {
        return getNextCorrelativo;
    },
    get hasActividadRegistrada () {
        return hasActividadRegistrada;
    },
    get hasApoderadoPrincipal () {
        return hasApoderadoPrincipal;
    },
    get listarSeccionesActivasDeAnio () {
        return listarSeccionesActivasDeAnio;
    },
    get obtenerResumen () {
        return obtenerResumen;
    },
    get update () {
        return update;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
async function listarSeccionesActivasDeAnio(deps, anioAcademicoId) {
    const rows = await deps.db.select({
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
    }).from(_schema.secciones).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, _schema.aniosAcademicos.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"))).groupBy(_schema.secciones.id, _schema.aniosAcademicos.anio, _schema.grados.numero, _schema.grados.nombre);
    return rows.map((row)=>{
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
    });
}
async function obtenerResumen(deps, calls, query, anioClsId) {
    let anioId = query?.anioAcademicoId || anioClsId;
    if (!anioId) {
        const anio = await calls.findAnioParaMatricula();
        anioId = anio?.id;
    }
    if (!anioId) {
        return {
            totalMatriculados: 0,
            totalRetirados: 0,
            totalTrasladados: 0,
            vacantesTotales: 0,
            vacantesOcupadas: 0,
            vacantesDisponibles: 0
        };
    }
    const condicionesMatricula = [
        (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioId)
    ];
    if (query?.gradoId) condicionesMatricula.push((0, _drizzleorm.eq)(_schema.secciones.gradoId, query.gradoId));
    if (query?.seccionId) condicionesMatricula.push((0, _drizzleorm.eq)(_schema.matriculas.seccionId, query.seccionId));
    if (query?.tipo) condicionesMatricula.push((0, _drizzleorm.eq)(_schema.matriculas.tipo, query.tipo));
    if (query?.search && query.search.trim().length >= 2) {
        const patron = `%${query.search.trim()}%`;
        condicionesMatricula.push((0, _drizzleorm.sql)`(
          ${_schema.personas.nombres} ILIKE ${patron}
          OR ${_schema.personas.apellidoPaterno} ILIKE ${patron}
          OR ${_schema.personas.apellidoMaterno} ILIKE ${patron}
          OR fn_nombre_coincide(${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}, ${_schema.personas.nombres}, ${query.search})
          OR ${_schema.personas.numeroDocumento} ILIKE ${patron}
          OR ${_schema.matriculas.codigo} ILIKE ${patron}
          OR ${_schema.estudiantes.codigo} ILIKE ${patron}
        )`);
    }
    const [conteos] = await deps.db.select({
        totalMatriculados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.matriculas.estado} = 'matriculado')::int`,
        totalRetirados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.matriculas.estado} = 'retirado')::int`,
        totalTrasladados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.matriculas.estado} = 'trasladado')::int`
    }).from(_schema.matriculas).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...condicionesMatricula));
    const condicionesSeccion = [
        (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId),
        (0, _drizzleorm.eq)(_schema.secciones.estado, "activa")
    ];
    if (query?.gradoId) condicionesSeccion.push((0, _drizzleorm.eq)(_schema.secciones.gradoId, query.gradoId));
    if (query?.seccionId) condicionesSeccion.push((0, _drizzleorm.eq)(_schema.secciones.id, query.seccionId));
    const seccionesRows = await deps.db.select({
        vacantes: _schema.secciones.vacantes,
        ocupadas: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.matriculas.estado} = 'matriculado')::int`
    }).from(_schema.secciones).leftJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).where((0, _drizzleorm.and)(...condicionesSeccion)).groupBy(_schema.secciones.id);
    let vacantesTotales = 0;
    let vacantesOcupadas = 0;
    for (const s of seccionesRows){
        vacantesTotales += Number(s.vacantes ?? 0);
        vacantesOcupadas += Number(s.ocupadas ?? 0);
    }
    return {
        totalMatriculados: Number(conteos?.totalMatriculados ?? 0),
        totalRetirados: Number(conteos?.totalRetirados ?? 0),
        totalTrasladados: Number(conteos?.totalTrasladados ?? 0),
        vacantesTotales,
        vacantesOcupadas,
        vacantesDisponibles: Math.max(0, vacantesTotales - vacantesOcupadas)
    };
}
async function hasApoderadoPrincipal(deps, estudianteId) {
    const [row] = await deps.db.select({
        id: _schema.estudianteApoderados.apoderadoId
    }).from(_schema.estudianteApoderados).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.estudianteApoderados.esPrincipal, true))).limit(1);
    return Boolean(row);
}
async function getNextCorrelativo(deps, anio) {
    const prefix = `${anio}-%`;
    const [row] = await deps.db.select({
        maxCodigo: (0, _drizzleorm.sql)`MAX(${_schema.matriculas.codigo})`
    }).from(_schema.matriculas).where((0, _drizzleorm.sql)`${_schema.matriculas.codigo} LIKE ${prefix}`);
    if (!row?.maxCodigo) return 1;
    const parts = row.maxCodigo.split("-");
    const num = Number(parts[1]);
    return Number.isFinite(num) ? num + 1 : 1;
}
async function countMatriculadosActivosEnSeccion(deps, seccionId) {
    const [row] = await deps.db.select({
        total: (0, _drizzleorm.count)()
    }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado")));
    return Number(row?.total ?? 0);
}
async function hasActividadRegistrada(deps, matriculaId) {
    const [asistenciasRow] = await deps.db.select({
        total: (0, _drizzleorm.count)()
    }).from(_schema.asistenciasEstudiante).where((0, _drizzleorm.eq)(_schema.asistenciasEstudiante.matriculaId, matriculaId));
    if (Number(asistenciasRow?.total ?? 0) > 0) return true;
    const [entregasRow] = await deps.db.select({
        total: (0, _drizzleorm.count)()
    }).from(_schema.entregasTarea).where((0, _drizzleorm.eq)(_schema.entregasTarea.matriculaId, matriculaId));
    return Number(entregasRow?.total ?? 0) > 0;
}
async function create(deps, data) {
    const [inserted] = await deps.db.insert(_schema.matriculas).values({
        estudianteId: data.estudianteId,
        seccionId: data.seccionId,
        anioAcademicoId: data.anioAcademicoId,
        codigo: data.codigo,
        fechaMatricula: data.fechaMatricula,
        tipo: data.tipo,
        estado: "matriculado",
        esRepitente: data.esRepitente ?? false,
        colegioProcedencia: data.colegioProcedencia ?? null,
        observaciones: data.observaciones ?? null,
        registradoPorId: data.registradoPorId ?? null
    }).returning({
        id: _schema.matriculas.id
    });
    return inserted.id;
}
async function update(deps, id, data) {
    await deps.db.update(_schema.matriculas).set({
        ...data,
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.eq)(_schema.matriculas.id, id));
}
async function deleteRecord(deps, id) {
    await deps.db.delete(_schema.matriculas).where((0, _drizzleorm.eq)(_schema.matriculas.id, id));
}
async function actualizarEstadoEstudiante(deps, estudianteId, nuevoEstado) {
    await deps.db.update(_schema.estudiantes).set({
        estado: nuevoEstado,
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.eq)(_schema.estudiantes.id, estudianteId));
}
async function egresarEstudianteYDesactivarCredenciales(deps, estudianteId) {
    await deps.db.transaction(async (tx)=>{
        const [est] = await tx.update(_schema.estudiantes).set({
            estado: "egresado",
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.estudiantes.id, estudianteId)).returning({
            personaId: _schema.estudiantes.personaId
        });
        if (!est) return;
        await tx.update(_schema.credenciales).set({
            activa: false,
            anuladaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            motivoAnulacion: "Estudiante egresado de 5.° de secundaria"
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, est.personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true)));
    });
}

//# sourceMappingURL=listar-secciones-activas-de-anio.js.map