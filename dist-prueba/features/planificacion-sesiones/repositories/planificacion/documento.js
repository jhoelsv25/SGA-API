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
    get estudiantesDeCursosSeccion () {
        return estudiantesDeCursosSeccion;
    },
    get lemaAnual () {
        return lemaAnual;
    },
    get nombreDeDocente () {
        return nombreDeDocente;
    },
    get ultimoNumero () {
        return ultimoNumero;
    },
    get ultimosDatosDeDocente () {
        return ultimosDatosDeDocente;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _shared = require("./shared");
async function lemaAnual(deps) {
    const [fila] = await deps.db.select({
        valor: _schema.variablesSistema.valor
    }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, "institucion.lema_anual"), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
    return fila?.valor.trim() ?? "";
}
async function estudiantesDeCursosSeccion(deps, ids) {
    if (ids.length === 0) return [];
    const filas = await deps.db.select({
        cursoSeccionId: _schema.cursosSeccion.id,
        paterno: _schema.personas.apellidoPaterno,
        materno: _schema.personas.apellidoMaterno,
        nombres: _schema.personas.nombres
    }).from(_schema.cursosSeccion).innerJoin(_schema.matriculas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.cursosSeccion.seccionId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.inArray)(_schema.cursosSeccion.id, ids)).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
    return filas.map((f)=>({
            cursoSeccionId: f.cursoSeccionId,
            nombre: `${[
                f.paterno,
                f.materno
            ].filter(Boolean).join(" ")}, ${f.nombres}`
        }));
}
async function ultimosDatosDeDocente(deps, docenteId) {
    const [fila] = await deps.db.select({
        coordinador: _schema.planificacionesSesion.coordinador,
        unidad: _schema.planificacionesSesion.unidad,
        acuerdos: _schema.planificacionesSesion.acuerdos
    }).from(_schema.planificacionesSesion).where((0, _drizzleorm.eq)(_schema.planificacionesSesion.docenteId, docenteId)).orderBy((0, _drizzleorm.desc)(_schema.planificacionesSesion.actualizadoEn)).limit(1);
    return fila ? {
        ...fila,
        acuerdos: fila.acuerdos
    } : null;
}
async function nombreDeDocente(deps, docenteId) {
    const [fila] = await deps.db.select({
        nombre: _shared.nombrePersona
    }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.eq)(_schema.docentes.id, docenteId)).limit(1);
    return fila?.nombre ?? null;
}
async function ultimoNumero(deps, docenteId, horarioId) {
    const result = await deps.db.execute((0, _drizzleorm.sql)`
    SELECT COALESCE(MAX(p.numero), 0)::int AS numero
    FROM planificaciones_sesion p
    JOIN horarios h ON h.id = p.horario_id
    JOIN cursos_seccion cs ON cs.id = h.curso_seccion_id
    JOIN secciones s ON s.id = cs.seccion_id
    JOIN horarios h0 ON h0.id = ${horarioId}
    JOIN cursos_seccion cs0 ON cs0.id = h0.curso_seccion_id
    JOIN secciones s0 ON s0.id = cs0.seccion_id
    WHERE p.docente_id = ${docenteId} AND cs.curso_id = cs0.curso_id
      AND s.grado_id = s0.grado_id AND s.anio_academico_id = s0.anio_academico_id`);
    return Number(result.rows[0]?.numero ?? 0);
}

//# sourceMappingURL=documento.js.map