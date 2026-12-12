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
    get base () {
        return base;
    },
    get historial () {
        return historial;
    },
    get planificacion () {
        return planificacion;
    },
    get planificacionDeBloque () {
        return planificacionDeBloque;
    },
    get planificacionesDeDocente () {
        return planificacionesDeDocente;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _shared = require("./shared");
function base(deps) {
    return deps.db.select(_shared.camposPlanificacion).from(_schema.planificacionesSesion).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.planificacionesSesion.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId));
}
async function planificacion(deps, id) {
    const [fila] = await base(deps).where((0, _drizzleorm.eq)(_schema.planificacionesSesion.id, id)).limit(1);
    return fila ?? null;
}
async function planificacionDeBloque(deps, horarioId, fecha) {
    const [fila] = await base(deps).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planificacionesSesion.horarioId, horarioId), (0, _drizzleorm.eq)(_schema.planificacionesSesion.fecha, fecha))).limit(1);
    return fila ?? null;
}
async function planificacionesDeDocente(deps, docenteId, desde, hasta) {
    return await base(deps).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planificacionesSesion.docenteId, docenteId), (0, _drizzleorm.between)(_schema.planificacionesSesion.fecha, desde, hasta)));
}
async function historial(deps, filtro) {
    return await deps.db.select({
        id: _schema.planificacionesSesion.id,
        fecha: (0, _drizzleorm.sql)`${_schema.planificacionesSesion.fecha}::text`,
        numero: _schema.planificacionesSesion.numero,
        titulo: _schema.planificacionesSesion.titulo,
        estado: _schema.planificacionesSesion.estado,
        docenteId: _schema.planificacionesSesion.docenteId,
        docenteNombre: _shared.nombrePersona,
        horaInicio: (0, _drizzleorm.sql)`${_schema.horarios.horaInicio}::text`,
        horaFin: (0, _drizzleorm.sql)`${_schema.horarios.horaFin}::text`,
        cursoNombre: _schema.cursos.nombre,
        seccionNombre: _schema.secciones.nombre,
        gradoNombre: _schema.grados.nombre,
        comentarios: (0, _drizzleorm.sql)`(select count(*)::int from ${_schema.planificacionesComentarios} c where c.planificacion_id = ${_schema.planificacionesSesion.id})`
    }).from(_schema.planificacionesSesion).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.planificacionesSesion.horarioId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.planificacionesSesion.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.between)(_schema.planificacionesSesion.fecha, filtro.desde, filtro.hasta), filtro.docenteId ? (0, _drizzleorm.eq)(_schema.planificacionesSesion.docenteId, filtro.docenteId) : undefined, filtro.estado ? (0, _drizzleorm.eq)(_schema.planificacionesSesion.estado, filtro.estado) : undefined)).orderBy((0, _drizzleorm.sql)`${_schema.planificacionesSesion.fecha} desc`, (0, _drizzleorm.sql)`${_schema.horarios.horaInicio} desc`).limit(500);
}

//# sourceMappingURL=base.js.map