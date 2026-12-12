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
    get bloque () {
        return bloque;
    },
    get bloquesBase () {
        return bloquesBase;
    },
    get bloquesDeDocente () {
        return bloquesDeDocente;
    },
    get usuarioDeDocente () {
        return usuarioDeDocente;
    },
    get usuariosConRol () {
        return usuariosConRol;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const camposBloque = {
    horarioId: _schema.horarios.id,
    cursoSeccionId: _schema.cursosSeccion.id,
    docenteId: (0, _drizzleorm.sql)`${_schema.cursosSeccion.docenteId}`,
    diaSemana: _schema.horarios.diaSemana,
    horaInicio: (0, _drizzleorm.sql)`${_schema.horarios.horaInicio}::text`,
    horaFin: (0, _drizzleorm.sql)`${_schema.horarios.horaFin}::text`,
    cursoNombre: _schema.cursos.nombre,
    areaCurricular: _schema.cursos.areaCurricular,
    seccionNombre: _schema.secciones.nombre,
    gradoNumero: _schema.grados.numero,
    gradoNombre: _schema.grados.nombre
};
function bloquesBase(deps) {
    return deps.db.select(camposBloque).from(_schema.horarios).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId));
}
async function bloque(deps, horarioId) {
    const [fila] = await bloquesBase(deps).where((0, _drizzleorm.eq)(_schema.horarios.id, horarioId)).limit(1);
    return fila ?? null;
}
function bloquesDeDocente(deps, docenteId) {
    return bloquesBase(deps).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.horarios.tipoBloque, "clase"))).orderBy((0, _drizzleorm.asc)(_schema.horarios.diaSemana), (0, _drizzleorm.asc)(_schema.horarios.horaInicio));
}
async function usuarioDeDocente(deps, docenteId) {
    const [fila] = await deps.db.select({
        id: _schema.usuarios.id
    }).from(_schema.docentes).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.id, docenteId), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"))).limit(1);
    return fila?.id ?? null;
}
async function usuariosConRol(deps, nombresRol) {
    if (nombresRol.length === 0) return [];
    const filas = await deps.db.selectDistinct({
        id: _schema.usuarios.id
    }).from(_schema.usuarios).innerJoin(_schema.usuarioRoles, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.roles.nombre, [
        ...nombresRol
    ]), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
    return filas.map((f)=>f.id);
}

//# sourceMappingURL=bloques-base.js.map