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
    get armarRespuestaDesdeContexto () {
        return armarRespuestaDesdeContexto;
    },
    get assertUserIsActive () {
        return assertUserIsActive;
    },
    get buildUserRole () {
        return buildUserRole;
    },
    get changePassword () {
        return changePassword;
    },
    get forgotPassword () {
        return forgotPassword;
    },
    get impersonate () {
        return impersonate;
    },
    get invalidarCacheUsuario () {
        return invalidarCacheUsuario;
    },
    get logout () {
        return logout;
    },
    get resolveRoles () {
        return resolveRoles;
    },
    get stopImpersonate () {
        return stopImpersonate;
    }
});
const _common = require("@nestjs/common");
const _cacheusuarioutil = require("../../utils/cache-usuario.util");
async function impersonate(deps, calls, adminUser, dto, oldToken, ipAddress, userAgent) {
    if (![
        "Administrador",
        "Soporte TI"
    ].includes(adminUser.role)) {
        throw new _common.ForbiddenException("Solo el Administrador o Soporte TI pueden ingresar en modo vista simulada.");
    }
    if (adminUser.impersonatedBy) {
        throw new _common.BadRequestException("Ya se encuentra en una vista simulada. Vuelva a su cuenta original primero.");
    }
    if (dto.userId === adminUser.id) {
        throw new _common.BadRequestException("No puede simular su propia cuenta.");
    }
    const targetUser = await deps.authRepository.findUserById(dto.userId);
    if (!targetUser) {
        throw new _common.NotFoundException("Usuario destino no encontrado.");
    }
    calls.assertUserIsActive(targetUser);
    const roles = await calls.resolveRoles(targetUser);
    const esAdministrador = (rol)=>rol.toLowerCase() === "administrador";
    if (!esAdministrador(adminUser.role) && roles.some((r)=>esAdministrador(r.nombre))) {
        throw new _common.ForbiddenException("Solo un Administrador puede ingresar como otro Administrador.");
    }
    let targetRoleId;
    if (dto.roleId) {
        const encontrado = roles.find((r)=>r.rolId === dto.roleId);
        if (!encontrado) {
            throw new _common.BadRequestException("El usuario destino no tiene asignado ese rol.");
        }
        targetRoleId = encontrado.rolId;
    }
    const { userDto, modules, activeRole } = await calls.buildUserRole(targetUser, targetRoleId);
    const impersonatedBy = {
        userId: adminUser.id,
        username: adminUser.username,
        roleId: adminUser.roleId,
        role: adminUser.role
    };
    userDto.impersonatedBy = {
        userId: impersonatedBy.userId,
        username: impersonatedBy.username,
        role: impersonatedBy.role
    };
    const payload = {
        sub: targetUser.id,
        username: targetUser.nombreUsuario,
        roleId: activeRole.rolId,
        role: activeRole.nombre,
        personaId: targetUser.personaId,
        impersonatedBy
    };
    if (oldToken) {
        await deps.sessionService.revokeSession(oldToken);
    }
    const accessToken = deps.sessionService.generateAccessToken(payload, false);
    await deps.sessionService.recordSession({
        userId: targetUser.id,
        token: accessToken,
        rememberMe: false,
        ipAddress,
        userAgent
    });
    await deps.auditService?.log({
        usuarioId: adminUser.id,
        accion: "iniciar_sesion",
        tabla: "usuarios",
        registroId: targetUser.id,
        valorNuevo: {
            vistaSimulada: true,
            usuarioSimulado: targetUser.nombreUsuario,
            rolSimulado: activeRole.nombre
        },
        direccionIp: ipAddress
    });
    return {
        message: `Vista simulada iniciada como ${targetUser.nombreUsuario} (${activeRole.nombre}).`,
        accessToken,
        user: userDto,
        modules
    };
}
async function stopImpersonate(deps, calls, currentUser, oldToken, ipAddress, userAgent) {
    if (!currentUser.impersonatedBy) {
        throw new _common.BadRequestException("La sesión actual no está en modo vista simulada.");
    }
    const adminInfo = currentUser.impersonatedBy;
    const adminUser = await deps.authRepository.findUserById(adminInfo.userId);
    if (!adminUser) {
        throw new _common.UnauthorizedException("La cuenta administradora original ya no existe.");
    }
    calls.assertUserIsActive(adminUser);
    const { userDto, modules, activeRole } = await calls.buildUserRole(adminUser, adminInfo.roleId);
    const payload = {
        sub: adminUser.id,
        username: adminUser.nombreUsuario,
        roleId: activeRole.rolId,
        role: activeRole.nombre,
        personaId: adminUser.personaId
    };
    if (oldToken) {
        await deps.sessionService.revokeSession(oldToken);
    }
    const accessToken = deps.sessionService.generateAccessToken(payload, false);
    await deps.sessionService.recordSession({
        userId: adminUser.id,
        token: accessToken,
        rememberMe: false,
        ipAddress,
        userAgent
    });
    await deps.auditService?.log({
        usuarioId: adminUser.id,
        accion: "cerrar_sesion",
        tabla: "usuarios",
        registroId: currentUser.id,
        valorAnterior: {
            vistaSimulada: true,
            usuarioSimulado: currentUser.username,
            rolSimulado: currentUser.role
        },
        direccionIp: ipAddress
    });
    return {
        message: `Sesión restaurada como ${adminUser.nombreUsuario} (${activeRole.nombre}).`,
        accessToken,
        user: userDto,
        modules
    };
}
async function logout(deps, calls, token, ipAddress) {
    if (!token) return;
    try {
        const payload = deps.sessionService.verifyAccessToken(token);
        if (payload?.sub) {
            await Promise.all([
                calls.invalidarCacheUsuario(payload.sub),
                deps.auditService?.log({
                    usuarioId: payload.sub,
                    accion: "cerrar_sesion",
                    tabla: "usuarios",
                    registroId: payload.sub,
                    direccionIp: ipAddress
                })
            ]);
        }
    } catch  {
    // Token may be expired or already revoked, continue to revoke
    }
    await deps.sessionService.revokeSession(token);
}
async function forgotPassword(deps, dto) {
    return deps.authPasswordService.forgotPassword(dto);
}
async function changePassword(deps, calls, userId, dto, currentToken) {
    const res = await deps.authPasswordService.changePassword(userId, dto, currentToken);
    await calls.invalidarCacheUsuario(userId);
    return res;
}
async function invalidarCacheUsuario(deps, userId) {
    if (!deps.cacheService) return;
    await Promise.all([
        deps.cacheService.del((0, _cacheusuarioutil.claveCacheUsuario)(userId)),
        deps.cacheService.delByPattern(`auth:contexto:${userId}:*`)
    ]);
}
function assertUserIsActive(user) {
    if (user.estado === "bloqueado") {
        throw new _common.UnauthorizedException("Tu cuenta ha sido bloqueada temporalmente por múltiples intentos fallidos. Contacta al administrador.");
    }
    if (user.estado !== "activo") {
        throw new _common.UnauthorizedException("Tu cuenta se encuentra inactiva");
    }
}
async function resolveRoles(deps, user) {
    const roles = await deps.authRepository.findUserRoles(user.id);
    if (roles.length > 0) return roles;
    const role = await deps.authRepository.findRoleById(user.rolId);
    return role ? [
        {
            rolId: role.id,
            nombre: role.nombre,
            esSistema: role.esSistema,
            esPrincipal: true
        }
    ] : [];
}
function armarRespuestaDesdeContexto(contexto) {
    if (!contexto.activeRole) {
        throw new _common.UnauthorizedException("La cuenta no tiene roles asignados.");
    }
    const { usuario, persona, institucion: inst, roles, activeRole, modules, menuRoutes } = contexto;
    const userDto = {
        id: usuario.id,
        username: usuario.nombreUsuario,
        email: persona?.correo ?? undefined,
        firstName: persona?.nombres ?? undefined,
        lastName: persona ? `${persona.apellidoPaterno} ${persona.apellidoMaterno ?? ""}`.trim() : undefined,
        roles: roles.map((p)=>p.nombre),
        userRoles: roles.map((p)=>({
                id: p.rolId,
                name: p.nombre,
                isPrincipal: p.esPrincipal
            })),
        activeRoleId: activeRole.rolId,
        activeRoleName: activeRole.nombre,
        institutionId: inst?.id ?? undefined,
        institutionName: inst?.nombre ?? undefined,
        avatarUrl: persona?.fotoUrl ?? undefined,
        mustChangePassword: usuario.debeCambiarContrasena,
        menuRoutes
    };
    return {
        userDto,
        modules: modules.map((mod)=>({
                ...mod,
                icon: mod.icon ?? undefined
            })),
        activeRole
    };
}
async function buildUserRole(deps, calls, user, requestedRoleId) {
    if (deps.authRepository.obtenerContextoSesion) {
        const contexto = await deps.authRepository.obtenerContextoSesion(user.id, requestedRoleId);
        if (contexto) {
            return calls.armarRespuestaDesdeContexto(contexto);
        }
    }
    const [roles, persona, inst] = await Promise.all([
        calls.resolveRoles(user),
        deps.authRepository.findPersonaById(user.personaId),
        deps.authRepository.findInstitution()
    ]);
    const activeRole = roles.find((p)=>p.rolId === requestedRoleId) ?? roles.find((p)=>p.esPrincipal) ?? roles[0];
    if (!activeRole) {
        throw new _common.UnauthorizedException("La cuenta no tiene roles asignados.");
    }
    const [modules, menuRoutes] = await Promise.all([
        deps.authRepository.getUserModules(activeRole.rolId, activeRole.esSistema),
        deps.authRepository.getMenuRoutes(activeRole.rolId, activeRole.esSistema)
    ]);
    const userDto = {
        id: user.id,
        username: user.nombreUsuario,
        email: persona?.correo ?? undefined,
        firstName: persona?.nombres ?? undefined,
        lastName: persona ? `${persona.apellidoPaterno} ${persona.apellidoMaterno ?? ""}`.trim() : undefined,
        roles: roles.map((p)=>p.nombre),
        userRoles: roles.map((p)=>({
                id: p.rolId,
                name: p.nombre,
                isPrincipal: p.esPrincipal
            })),
        activeRoleId: activeRole.rolId,
        activeRoleName: activeRole.nombre,
        institutionId: inst?.id ?? undefined,
        institutionName: inst?.nombre ?? undefined,
        avatarUrl: persona?.fotoUrl ?? undefined,
        mustChangePassword: user.debeCambiarContrasena,
        menuRoutes
    };
    return {
        userDto,
        modules,
        activeRole
    };
}

//# sourceMappingURL=impersonate.js.map