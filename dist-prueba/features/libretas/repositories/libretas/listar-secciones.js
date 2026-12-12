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
    get adjuntarUsuariosFamilia () {
        return adjuntarUsuariosFamilia;
    },
    get listarSecciones () {
        return listarSecciones;
    },
    get seccionesDePersona () {
        return seccionesDePersona;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _shared = require("./shared");
async function listarSecciones(deps, anioId) {
    const rows = await deps.db.select({
        id: _schema.secciones.id,
        nombre: _schema.secciones.nombre,
        gradoNombre: _schema.grados.nombre
    }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa")));
    return rows;
}
async function seccionesDePersona(deps, personaId, alcance) {
    if (alcance === "colegio") return [];
    const tutor = await deps.db.select({
        id: _schema.secciones.id
    }).from(_schema.secciones).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.secciones.tutorId, _schema.docentes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn)));
    if (alcance === "tutoria") return tutor.map((row)=>row.id);
    const dicta = await deps.db.select({
        id: _schema.cursosSeccion.seccionId
    }).from(_schema.cursosSeccion).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, _schema.docentes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn)));
    return [
        ...new Set([
            ...tutor.map((row)=>row.id),
            ...dicta.map((row)=>row.id)
        ])
    ];
}
async function adjuntarUsuariosFamilia(deps, rows) {
    if (rows.length === 0) return [];
    const personaIds = rows.map((row)=>row.estudiantePersonaId);
    const estudianteIds = rows.map((row)=>row.estudianteId);
    const cuentas = await deps.db.select({
        id: _schema.usuarios.id,
        personaId: _schema.usuarios.personaId
    }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.usuarios.personaId, personaIds), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
    const principales = await deps.db.select({
        estudianteId: _schema.estudianteApoderados.estudianteId,
        personaId: _schema.apoderados.personaId
    }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.estudianteApoderados.estudianteId, estudianteIds), (0, _drizzleorm.eq)(_schema.estudianteApoderados.esPrincipal, true)));
    const personaApoderado = principales.map((item)=>item.personaId);
    const cuentasApoderado = personaApoderado.length === 0 ? [] : await deps.db.select({
        id: _schema.usuarios.id,
        personaId: _schema.usuarios.personaId
    }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.usuarios.personaId, personaApoderado), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
    const usuarioPorPersona = new Map(cuentas.map((cuenta)=>[
            cuenta.personaId,
            cuenta.id
        ]));
    const apoderadoPorEstudiante = new Map(principales.map((item)=>[
            item.estudianteId,
            item.personaId
        ]));
    const usuarioApoderadoPorPersona = new Map(cuentasApoderado.map((cuenta)=>[
            cuenta.personaId,
            cuenta.id
        ]));
    return rows.map((row)=>{
        const estado = row.estado;
        const personaApoderadoId = apoderadoPorEstudiante.get(row.estudianteId);
        return {
            matriculaId: row.matriculaId,
            codigo: row.codigo,
            numeroDocumento: row.numeroDocumento ?? null,
            nombreCompleto: (0, _shared.nombrePersona)(row.nombres, row.paterno, row.materno),
            seccionId: row.seccionId,
            libretaId: row.libretaId,
            estado: estado === "pendiente" || estado === "a_tiempo" || estado === "fuera_de_plazo" ? estado : null,
            fechaLimite: row.fechaLimite,
            usuarioEstudianteId: usuarioPorPersona.get(row.estudiantePersonaId) ?? null,
            usuarioApoderadoId: personaApoderadoId ? usuarioApoderadoPorPersona.get(personaApoderadoId) ?? null : null
        };
    });
}

//# sourceMappingURL=listar-secciones.js.map