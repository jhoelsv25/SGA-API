"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserRolesService", {
    enumerable: true,
    get: function() {
        return UserRolesService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _rolesrepository = require("../../roles/repositories/roles.repository");
const _constants = require("../constants");
const _usersrepository = require("../repositories/users.repository");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
let UserRolesService = class UserRolesService {
    async assertUserExists(id) {
        const user = await this.usersRepository.findUserById(id);
        if (!user) {
            throw new _common.NotFoundException("Usuario no encontrado.");
        }
        return user;
    }
    /** RF-002 V4: rechaza los roles que dependen de una ficha que la persona no tiene vigente. */ async exigirFichaParaRoles(personaId, rolIds) {
        const rolesPedidos = await Promise.all(rolIds.map((id)=>this.rolesRepository.findById(id)));
        const conFicha = rolesPedidos.flatMap((rol)=>{
            const ficha = rol ? _constants.ROLES_CON_FICHA.get(rol.nombre) : undefined;
            return rol && ficha ? [
                {
                    nombre: rol.nombre,
                    ...ficha
                }
            ] : [];
        });
        if (conFicha.length === 0) return;
        const vigentes = personaId ? await this.usersRepository.findTiposFichaVigente(personaId) : [];
        const faltante = conFicha.find((rol)=>!vigentes.includes(rol.tipo));
        if (faltante) {
            throw new _common.ConflictException(_constants.USER_ROLE_MESSAGES.ROL_REQUIERE_FICHA(faltante.nombre, faltante.opcion));
        }
    }
    /** RF-002 V4: mientras la ficha siga vigente, su rol no se puede retirar. */ async exigirSinFichaVigente(personaId, rolNombre) {
        const ficha = _constants.ROLES_CON_FICHA.get(rolNombre);
        if (!ficha) return;
        const vigentes = await this.usersRepository.findTiposFichaVigente(personaId);
        if (vigentes.includes(ficha.tipo)) {
            throw new _common.ConflictException(_constants.USER_ROLE_MESSAGES.RETIRO_CON_FICHA(rolNombre, ficha.opcion));
        }
    }
    async changeRole(id, dto, actorUser, ip) {
        // Regla: No puede cambiarse el rol a sí mismo
        if (actorUser.id === id) {
            throw new _common.BadRequestException("No puede desactivar su propia cuenta ni cambiar su propio rol.");
        }
        const user = await this.assertUserExists(id);
        const role = await this.rolesRepository.findById(dto.rolId);
        if (!role || !role.activo) {
            throw new _common.NotFoundException("El rol seleccionado no existe o no está activo.");
        }
        await this.exigirFichaParaRoles(user.persona.id, [
            dto.rolId
        ]);
        // El cambio retira el rol principal anterior
        if (user.rol.id !== dto.rolId) {
            await this.exigirSinFichaVigente(user.persona.id, user.rol.nombre);
        }
        const updated = await this.usersRepository.update(id, {
            rolId: dto.rolId
        });
        // RF-001 V2: el rol principal en usuario_roles sigue a usuarios.rol_id
        await this.usersRepository.syncPrincipalRole(id, dto.rolId, actorUser.id);
        await this.auditService.log({
            usuarioId: actorUser.id,
            accion: "actualizar",
            tabla: "usuarios",
            registroId: id,
            valorAnterior: {
                rolId: user.rol.id,
                rolNombre: user.rol.nombre
            },
            valorNuevo: {
                rolId: role.id,
                rolNombre: role.nombre
            },
            direccionIp: ip
        });
        return updated;
    }
    // ── RF-002 V2 (HU1): varios roles por cuenta ──────────────────────────
    async listRoles(id, includeRetired = false) {
        await this.assertUserExists(id);
        return this.usersRepository.findRoles(id, includeRetired);
    }
    async addRole(id, dto, actorUser, ip) {
        const user = await this.assertUserExists(id);
        const role = await this.rolesRepository.findById(dto.rolId);
        if (!role || !role.activo) {
            throw new _common.NotFoundException(_constants.USER_ROLE_MESSAGES.ROLE_NOT_FOUND);
        }
        const vigentes = await this.usersRepository.findRoles(id, false);
        if (vigentes.some((p)=>p.rolId === dto.rolId)) {
            throw new _common.ConflictException(_constants.USER_ROLE_MESSAGES.ALREADY_ASSIGNED);
        }
        await this.exigirFichaParaRoles(user.persona.id, [
            dto.rolId
        ]);
        await this.usersRepository.addRole(id, dto.rolId, actorUser.id);
        await this.auditService.log({
            usuarioId: actorUser.id,
            accion: "crear",
            tabla: "usuario_roles",
            registroId: id,
            valorNuevo: {
                rolId: role.id,
                rolNombre: role.nombre,
                esPrincipal: false
            },
            direccionIp: ip
        });
        return this.usersRepository.findRoles(id, false);
    }
    async setPrincipalRole(id, rolId, actorUser, ip) {
        await this.assertUserExists(id);
        const vigentes = await this.usersRepository.findRoles(id, false);
        const target = vigentes.find((p)=>p.rolId === rolId);
        if (!target) {
            throw new _common.NotFoundException(_constants.USER_ROLE_MESSAGES.NOT_ASSIGNED);
        }
        const anterior = vigentes.find((p)=>p.esPrincipal);
        if (!target.esPrincipal) {
            await this.usersRepository.setPrincipalRole(id, rolId);
            await this.auditService.log({
                usuarioId: actorUser.id,
                accion: "actualizar",
                tabla: "usuario_roles",
                registroId: id,
                valorAnterior: {
                    rolPrincipal: anterior?.rolNombre ?? null
                },
                valorNuevo: {
                    rolPrincipal: target.rolNombre
                },
                direccionIp: ip
            });
        }
        return this.usersRepository.findRoles(id, false);
    }
    async retireRole(id, rolId, actorUser, ip) {
        const user = await this.assertUserExists(id);
        const vigentes = await this.usersRepository.findRoles(id, false);
        const target = vigentes.find((p)=>p.rolId === rolId);
        if (!target) {
            throw new _common.NotFoundException(_constants.USER_ROLE_MESSAGES.NOT_ASSIGNED);
        }
        if (actorUser.id === id && target.rolNombre === "Administrador") {
            throw new _common.BadRequestException(_constants.USER_ROLE_MESSAGES.SELF_ADMIN);
        }
        if (vigentes.length === 1) {
            throw new _common.BadRequestException(_constants.USER_ROLE_MESSAGES.LAST_ROLE);
        }
        if (target.esPrincipal) {
            throw new _common.BadRequestException(_constants.USER_ROLE_MESSAGES.RETIRE_PRINCIPAL);
        }
        await this.exigirSinFichaVigente(user.persona.id, target.rolNombre);
        await this.usersRepository.retireRole(id, rolId, actorUser.id);
        await this.auditService.log({
            usuarioId: actorUser.id,
            accion: "actualizar",
            tabla: "usuario_roles",
            registroId: id,
            valorAnterior: {
                rolId,
                rolNombre: target.rolNombre,
                vigente: true
            },
            valorNuevo: {
                rolId,
                rolNombre: target.rolNombre,
                vigente: false
            },
            direccionIp: ip
        });
        return this.usersRepository.findRoles(id, false);
    }
    constructor(usersRepository, rolesRepository, auditService){
        this.usersRepository = usersRepository;
        this.rolesRepository = rolesRepository;
        this.auditService = auditService;
    }
};
UserRolesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _usersrepository.UsersRepository === "undefined" ? Object : _usersrepository.UsersRepository,
        typeof _rolesrepository.RolesRepository === "undefined" ? Object : _rolesrepository.RolesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], UserRolesService);

//# sourceMappingURL=user-roles.service.js.map