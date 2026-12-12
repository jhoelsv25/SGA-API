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
    get addRole () {
        return addRole;
    },
    get closeAllUserSessions () {
        return closeAllUserSessions;
    },
    get findEligiblePersonas () {
        return findEligiblePersonas;
    },
    get findRoles () {
        return findRoles;
    },
    get findTiposFichaVigente () {
        return findTiposFichaVigente;
    },
    get findUsers () {
        return findUsers;
    },
    get retireRole () {
        return retireRole;
    },
    get setPrincipalRole () {
        return setPrincipalRole;
    },
    get update () {
        return update;
    }
});
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const _schema = require("../../../../core/database/schema");
const _fichaacademicautil = require("../../../personas/utils/ficha-academica.util");
const _utils = require("../../../../common/utils");
async function findTiposFichaVigente(deps, personaId) {
    const [docente, estudiante, apoderado] = await Promise.all([
        deps.db.select({
            id: _schema.docentes.id
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn), (0, _drizzleorm.inArray)(_schema.docentes.estado, [
            ..._fichaacademicautil.ESTADOS_FICHA_VIGENTE.docente
        ]))).limit(1),
        deps.db.select({
            id: _schema.estudiantes.id
        }).from(_schema.estudiantes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn), (0, _drizzleorm.inArray)(_schema.estudiantes.estado, [
            ..._fichaacademicautil.ESTADOS_FICHA_VIGENTE.estudiante
        ]))).limit(1),
        deps.db.select({
            id: _schema.apoderados.id
        }).from(_schema.apoderados).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, personaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn))).limit(1)
    ]);
    const tipos = [];
    if (docente.length > 0) tipos.push("docente");
    if (estudiante.length > 0) tipos.push("estudiante");
    if (apoderado.length > 0) tipos.push("apoderado");
    return tipos;
}
async function findRoles(deps, userId, includeRetired) {
    const asignador = (0, _pgcore.alias)(_schema.usuarios, "asignador");
    const retirador = (0, _pgcore.alias)(_schema.usuarios, "retirador");
    const conditions = [
        (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, userId)
    ];
    if (!includeRetired) conditions.push((0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true));
    const rows = await deps.db.select({
        id: _schema.usuarioRoles.id,
        rolId: _schema.usuarioRoles.rolId,
        rolNombre: _schema.roles.nombre,
        esPrincipal: _schema.usuarioRoles.esPrincipal,
        vigente: _schema.usuarioRoles.vigente,
        asignadoEn: _schema.usuarioRoles.asignadoEn,
        asignadoPor: asignador.nombreUsuario,
        retiradoEn: _schema.usuarioRoles.retiradoEn,
        retiradoPor: retirador.nombreUsuario
    }).from(_schema.usuarioRoles).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, _schema.roles.id)).leftJoin(asignador, (0, _drizzleorm.eq)(_schema.usuarioRoles.asignadoPorId, asignador.id)).leftJoin(retirador, (0, _drizzleorm.eq)(_schema.usuarioRoles.retiradoPorId, retirador.id)).where((0, _drizzleorm.and)(...conditions)).orderBy((0, _drizzleorm.desc)(_schema.usuarioRoles.vigente), (0, _drizzleorm.desc)(_schema.usuarioRoles.esPrincipal), (0, _drizzleorm.desc)(_schema.usuarioRoles.asignadoEn));
    return rows;
}
async function addRole(deps, userId, rolId, actorId) {
    await deps.db.insert(_schema.usuarioRoles).values({
        usuarioId: userId,
        rolId,
        esPrincipal: false,
        asignadoPorId: actorId
    });
}
async function setPrincipalRole(deps, userId, rolId) {
    await deps.db.transaction(async (tx)=>{
        await tx.update(_schema.usuarioRoles).set({
            esPrincipal: false
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, userId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.eq)(_schema.usuarioRoles.esPrincipal, true)));
        await tx.update(_schema.usuarioRoles).set({
            esPrincipal: true
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, userId), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, rolId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
        // usuarios.rol_id sigue al rol principal (compatibilidad con la V1)
        await tx.update(_schema.usuarios).set({
            rolId,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.usuarios.id, userId));
    });
}
async function retireRole(deps, userId, rolId, actorId) {
    await deps.db.update(_schema.usuarioRoles).set({
        vigente: false,
        esPrincipal: false,
        retiradoPorId: actorId,
        retiradoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, userId), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, rolId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
}
async function update(deps, calls, id, data) {
    const updateValues = {
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    };
    if (data.rolId !== undefined) {
        updateValues.rolId = data.rolId;
    }
    if (data.nombreUsuario !== undefined) {
        updateValues.nombreUsuario = data.nombreUsuario.trim();
    }
    if (data.contrasenaHash !== undefined) {
        updateValues.contrasenaHash = data.contrasenaHash;
    }
    if (data.estado !== undefined) {
        updateValues.estado = data.estado;
    }
    if (data.intentosFallidos !== undefined) {
        updateValues.intentosFallidos = data.intentosFallidos;
    }
    if (data.debeCambiarContrasena !== undefined) {
        updateValues.debeCambiarContrasena = data.debeCambiarContrasena;
    }
    await deps.db.update(_schema.usuarios).set(updateValues).where((0, _drizzleorm.eq)(_schema.usuarios.id, id));
    return await calls.findUserById(id);
}
async function findUsers(deps, query) {
    const limit = query.limit && query.limit > 0 ? query.limit : 10;
    const decodedCursor = (0, _utils.decodeCursor)(query.cursor);
    const payload = {
        rolId: query.rolId ?? null,
        estado: query.estado ?? null,
        search: query.search?.trim() || null,
        cursorPaterno: decodedCursor?.apellidoPaterno ?? null,
        cursorMaterno: decodedCursor?.apellidoMaterno ?? null,
        cursorNombres: decodedCursor?.nombres ?? null,
        cursorId: decodedCursor?.id ?? null,
        limit
    };
    const result = await deps.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_usuarios(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
    const jsonResult = result.rows?.[0]?.resultado ?? {};
    const data = jsonResult.data ?? [];
    const hasMore = Boolean(jsonResult.hasMore);
    const nextCursor = hasMore && jsonResult.nextCursorId && jsonResult.nextCursorPaterno != null ? (0, _utils.encodeCursor)({
        apellidoPaterno: jsonResult.nextCursorPaterno,
        apellidoMaterno: jsonResult.nextCursorMaterno ?? "",
        nombres: jsonResult.nextCursorNombres ?? "",
        id: jsonResult.nextCursorId
    }) : null;
    return {
        data,
        nextCursor,
        hasMore,
        limit,
        mensaje: data.length === 0 ? "No se encontraron usuarios para los filtros seleccionados." : undefined
    };
}
async function findEligiblePersonas(deps, search) {
    const conditions = [
        (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn),
        (0, _drizzleorm.isNull)(_schema.usuarios.id)
    ];
    if (search && search.trim() !== "") {
        const pattern = `%${search.trim()}%`;
        conditions.push((0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.personas.numeroDocumento, pattern), (0, _drizzleorm.ilike)(_schema.personas.nombres, pattern), (0, _drizzleorm.ilike)(_schema.personas.apellidoPaterno, pattern), (0, _drizzleorm.ilike)(_schema.personas.apellidoMaterno, pattern), (0, _drizzleorm.sql)`fn_nombre_coincide(${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}, ${_schema.personas.nombres}, ${search.trim()})`));
    }
    const rows = await deps.db.select({
        id: _schema.personas.id,
        tipoDocumento: _schema.personas.tipoDocumento,
        numeroDocumento: _schema.personas.numeroDocumento,
        nombres: _schema.personas.nombres,
        apellidoPaterno: _schema.personas.apellidoPaterno,
        apellidoMaterno: _schema.personas.apellidoMaterno,
        correo: _schema.personas.correo,
        fotoUrl: _schema.personas.fotoUrl
    }).from(_schema.personas).leftJoin(_schema.usuarios, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).where((0, _drizzleorm.and)(...conditions)).orderBy(_schema.personas.apellidoPaterno, _schema.personas.apellidoMaterno, _schema.personas.nombres).limit(30);
    return rows;
}
async function closeAllUserSessions(deps, userId) {
    await deps.db.update(_schema.sesiones).set({
        cerradaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesiones.usuarioId, userId), (0, _drizzleorm.isNull)(_schema.sesiones.cerradaEn)));
}

//# sourceMappingURL=find-tipos-ficha-vigente.js.map