"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "retirarRolConservandoCuenta", {
    enumerable: true,
    get: function() {
        return retirarRolConservandoCuenta;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../core/database/schema");
const rolesVigentes = (tx, usuarioId)=>tx.select({
        rolId: _schema.usuarioRoles.rolId,
        nombre: _schema.roles.nombre,
        esPrincipal: _schema.usuarioRoles.esPrincipal
    }).from(_schema.usuarioRoles).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, _schema.roles.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
async function retirarRolConservandoCuenta(tx, usuarioId, rolNombre, actorId) {
    const vigentes = await rolesVigentes(tx, usuarioId);
    const retirado = vigentes.find((rol)=>rol.nombre === rolNombre);
    const restantes = vigentes.filter((rol)=>rol.nombre !== rolNombre);
    if (restantes.length === 0) return false;
    if (!retirado) return true;
    await tx.update(_schema.usuarioRoles).set({
        vigente: false,
        esPrincipal: false,
        retiradoPorId: actorId,
        retiradoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, retirado.rolId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
    if (retirado.esPrincipal) {
        const [nuevoPrincipal] = restantes;
        await tx.update(_schema.usuarioRoles).set({
            esPrincipal: true
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, nuevoPrincipal.rolId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
        await tx.update(_schema.usuarios).set({
            rolId: nuevoPrincipal.rolId,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId));
    }
    return true;
}

//# sourceMappingURL=retiro-rol.util.js.map