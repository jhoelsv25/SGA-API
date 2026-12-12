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
    get existeCorreo () {
        return existeCorreo;
    },
    get findPersonaByDocumento () {
        return findPersonaByDocumento;
    },
    get findPersonaById () {
        return findPersonaById;
    },
    get findRolesSugeridosActivos () {
        return findRolesSugeridosActivos;
    },
    get findUserById () {
        return findUserById;
    },
    get findUserByPersonaId () {
        return findUserByPersonaId;
    },
    get findUserByUsername () {
        return findUserByUsername;
    },
    get isCargoVigente () {
        return isCargoVigente;
    },
    get mapUserResult () {
        return mapUserResult;
    },
    get registrarCuenta () {
        return registrarCuenta;
    },
    get syncPrincipalRole () {
        return syncPrincipalRole;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
/** RF-002 V3: cargos que no son de personal; ceden ante un cargo de personal. */ const CARGOS_NO_PERSONAL = [
    "Estudiante",
    "Apoderado(a)"
];
function mapUserResult(row) {
    return {
        id: row.usuario.id,
        nombreUsuario: row.usuario.nombreUsuario,
        estado: row.usuario.estado,
        debeCambiarContrasena: row.usuario.debeCambiarContrasena,
        intentosFallidos: row.usuario.intentosFallidos,
        ultimoAcceso: row.usuario.ultimoAcceso,
        creadoEn: row.usuario.creadoEn,
        actualizadoEn: row.usuario.actualizadoEn,
        persona: {
            id: row.persona.id,
            tipoDocumento: row.persona.tipoDocumento,
            numeroDocumento: row.persona.numeroDocumento,
            nombres: row.persona.nombres,
            apellidoPaterno: row.persona.apellidoPaterno,
            apellidoMaterno: row.persona.apellidoMaterno,
            correo: row.persona.correo,
            fotoUrl: row.persona.fotoUrl
        },
        rol: {
            id: row.rol.id,
            nombre: row.rol.nombre,
            esSistema: row.rol.esSistema
        }
    };
}
async function findUserById(deps, calls, id) {
    const [result] = await deps.db.select({
        usuario: _schema.usuarios,
        persona: _schema.personas,
        rol: _schema.roles
    }).from(_schema.usuarios).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.usuarios.rolId, _schema.roles.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, id), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
    return result ? calls.mapUserResult(result) : null;
}
async function findUserByPersonaId(deps, calls, personaId) {
    const [result] = await deps.db.select({
        usuario: _schema.usuarios,
        persona: _schema.personas,
        rol: _schema.roles
    }).from(_schema.usuarios).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.usuarios.rolId, _schema.roles.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, personaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
    return result ? calls.mapUserResult(result) : null;
}
async function findUserByUsername(deps, calls, username) {
    const [result] = await deps.db.select({
        usuario: _schema.usuarios,
        persona: _schema.personas,
        rol: _schema.roles
    }).from(_schema.usuarios).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.usuarios.rolId, _schema.roles.id)).where((0, _drizzleorm.and)((0, _drizzleorm.ilike)(_schema.usuarios.nombreUsuario, username.trim()), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
    return result ? calls.mapUserResult(result) : null;
}
async function findPersonaById(deps, id) {
    const [row] = await deps.db.select({
        id: _schema.personas.id,
        numeroDocumento: _schema.personas.numeroDocumento
    }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.id, id), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
    return row ?? null;
}
async function findPersonaByDocumento(deps, tipoDocumento, numeroDocumento) {
    const [row] = await deps.db.select({
        id: _schema.personas.id,
        numeroDocumento: _schema.personas.numeroDocumento
    }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.tipoDocumento, tipoDocumento), (0, _drizzleorm.eq)(_schema.personas.numeroDocumento, numeroDocumento.trim()), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
    return row ?? null;
}
async function existeCorreo(deps, correo) {
    const [row] = await deps.db.select({
        id: _schema.personas.id
    }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.ilike)(_schema.personas.correo, correo.trim()), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
    return Boolean(row);
}
async function isCargoVigente(deps, cargoId) {
    const [row] = await deps.db.select({
        id: _schema.cargos.id
    }).from(_schema.cargos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cargos.id, cargoId), (0, _drizzleorm.eq)(_schema.cargos.vigente, true))).limit(1);
    return Boolean(row);
}
async function findRolesSugeridosActivos(deps, cargoId) {
    const rows = await deps.db.select({
        rolId: _schema.cargoRolesSugeridos.rolId
    }).from(_schema.cargoRolesSugeridos).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.cargoRolesSugeridos.rolId, _schema.roles.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cargoRolesSugeridos.cargoId, cargoId), (0, _drizzleorm.eq)(_schema.roles.activo, true))).orderBy(_schema.roles.nombre);
    return rows.map((r)=>r.rolId);
}
async function registrarCuenta(deps, data) {
    return deps.db.transaction(async (tx)=>{
        // 1. Persona: la del padrón o una nueva
        let personaId = data.personaId;
        if (!personaId) {
            const p = data.nuevaPersona;
            const [creada] = await tx.insert(_schema.personas).values({
                tipoDocumento: p.tipoDocumento,
                numeroDocumento: p.numeroDocumento.trim(),
                nombres: p.nombres.trim(),
                apellidoPaterno: p.apellidoPaterno.trim(),
                apellidoMaterno: p.apellidoMaterno?.trim() || null,
                sexo: p.sexo,
                correo: p.correo?.trim() || null,
                celular: p.celular?.trim() || null
            }).returning({
                id: _schema.personas.id
            });
            personaId = creada.id;
        }
        // 2. Cargo: uno solo vigente. Se conserva el que tenga, salvo que sea
        //    Estudiante o Apoderado(a) y el nuevo sea un cargo de personal.
        const [actual] = await tx.select({
            id: _schema.personaCargos.id,
            cargoId: _schema.personaCargos.cargoId,
            nombre: _schema.cargos.nombre
        }).from(_schema.personaCargos).innerJoin(_schema.cargos, (0, _drizzleorm.eq)(_schema.personaCargos.cargoId, _schema.cargos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.personaId, personaId), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true))).limit(1);
        const [nuevo] = await tx.select({
            nombre: _schema.cargos.nombre
        }).from(_schema.cargos).where((0, _drizzleorm.eq)(_schema.cargos.id, data.cargoId)).limit(1);
        const reemplazar = actual && actual.cargoId !== data.cargoId && CARGOS_NO_PERSONAL.includes(actual.nombre) && !CARGOS_NO_PERSONAL.includes(nuevo.nombre);
        if (reemplazar) {
            await tx.update(_schema.personaCargos).set({
                vigente: false,
                esPrincipal: false,
                fechaFin: (0, _drizzleorm.sql)`GREATEST(${_schema.personaCargos.fechaInicio}, CURRENT_DATE)`
            }).where((0, _drizzleorm.eq)(_schema.personaCargos.id, actual.id));
        }
        if (!actual || reemplazar) {
            await tx.insert(_schema.personaCargos).values({
                personaId,
                cargoId: data.cargoId,
                fechaInicio: (0, _drizzleorm.sql)`CURRENT_DATE`,
                esPrincipal: true,
                registradoPorId: data.actorId
            });
        }
        // 3. Cuenta: se reutiliza la vigente o se crea con el primer rol como principal
        let usuarioId = data.usuarioExistenteId;
        if (!usuarioId) {
            const [creado] = await tx.insert(_schema.usuarios).values({
                personaId,
                rolId: data.rolIds[0],
                nombreUsuario: data.nombreUsuario.trim(),
                contrasenaHash: data.contrasenaHash,
                debeCambiarContrasena: true,
                estado: "activo",
                intentosFallidos: 0
            }).returning({
                id: _schema.usuarios.id
            });
            usuarioId = creado.id;
        }
        // 4. Roles: solo se agregan los que la cuenta aún no tiene vigentes
        const rolesVigentes = await tx.select({
            rolId: _schema.usuarioRoles.rolId
        }).from(_schema.usuarioRoles).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
        const yaTiene = new Set(rolesVigentes.map((r)=>r.rolId));
        const nuevos = data.rolIds.filter((rolId)=>!yaTiene.has(rolId));
        if (nuevos.length > 0) {
            await tx.insert(_schema.usuarioRoles).values(nuevos.map((rolId)=>({
                    usuarioId: usuarioId,
                    rolId,
                    esPrincipal: !data.usuarioExistenteId && rolId === data.rolIds[0],
                    asignadoPorId: data.actorId
                })));
        }
        return usuarioId;
    });
}
async function syncPrincipalRole(deps, userId, rolId, actorId) {
    await deps.db.transaction(async (tx)=>{
        // 1. Retirar el rol principal anterior si es otro (historial: vigente false)
        await tx.update(_schema.usuarioRoles).set({
            esPrincipal: false,
            vigente: false,
            retiradoPorId: actorId ?? userId,
            retiradoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, userId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.eq)(_schema.usuarioRoles.esPrincipal, true), (0, _drizzleorm.sql)`${_schema.usuarioRoles.rolId} <> ${rolId}`));
        // 2. Marcar como principal el rol si ya estaba asignado, o asignarlo
        const [vigente] = await tx.select({
            id: _schema.usuarioRoles.id
        }).from(_schema.usuarioRoles).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, userId), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, rolId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true))).limit(1);
        if (vigente) {
            await tx.update(_schema.usuarioRoles).set({
                esPrincipal: true
            }).where((0, _drizzleorm.eq)(_schema.usuarioRoles.id, vigente.id));
        } else {
            await tx.insert(_schema.usuarioRoles).values({
                usuarioId: userId,
                rolId,
                esPrincipal: true,
                asignadoPorId: actorId
            });
        }
    });
}

//# sourceMappingURL=map-user-result.js.map