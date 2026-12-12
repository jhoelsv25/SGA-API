"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RolesService", {
    enumerable: true,
    get: function() {
        return RolesService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _rolesconstants = require("./constants/roles.constants");
const _rolesrepository = require("./repositories/roles.repository");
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
let RolesService = class RolesService {
    async findAll(soloActivos) {
        return this.rolesRepository.findAll(soloActivos);
    }
    async findById(id) {
        const role = await this.rolesRepository.findById(id);
        if (!role) {
            throw new _common.NotFoundException("Rol no encontrado.");
        }
        return role;
    }
    async create(dto, actorId, ip) {
        const existing = await this.rolesRepository.findByName(dto.nombre);
        if (existing) {
            throw new _common.ConflictException("Ya existe un rol con ese nombre.");
        }
        const created = await this.rolesRepository.create({
            nombre: dto.nombre,
            descripcion: dto.descripcion,
            esSistema: false
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "roles",
            registroId: created.id,
            valorNuevo: {
                nombre: created.nombre,
                descripcion: created.descripcion
            },
            direccionIp: ip
        });
        return created;
    }
    async update(id, dto, actorId, ip) {
        const role = await this.rolesRepository.findById(id);
        if (!role) {
            throw new _common.NotFoundException("Rol no encontrado.");
        }
        // Regla: Roles del sistema no se pueden renombrar
        if (role.esSistema || (0, _rolesconstants.esRolDelSistema)(role.nombre)) {
            if (dto.nombre && dto.nombre.trim().toLowerCase() !== role.nombre.toLowerCase()) {
                throw new _common.BadRequestException("Los roles del sistema no se pueden eliminar ni renombrar.");
            }
        }
        // Regla: Nombre de rol único
        if (dto.nombre && dto.nombre.trim().toLowerCase() !== role.nombre.toLowerCase()) {
            const existing = await this.rolesRepository.findByName(dto.nombre);
            if (existing && existing.id !== id) {
                throw new _common.ConflictException("Ya existe un rol con ese nombre.");
            }
        }
        // Regla: Desactivar un rol con cuentas asignadas está prohibido
        if (dto.activo === false && role.activo === true) {
            if (role.esSistema || (0, _rolesconstants.esRolDelSistema)(role.nombre)) {
                throw new _common.BadRequestException("Los roles del sistema no se pueden eliminar ni renombrar.");
            }
            const assignedUsers = await this.rolesRepository.countAssignedUsers(id);
            if (assignedUsers > 0) {
                throw new _common.BadRequestException("No se puede desactivar un rol que tiene cuentas asignadas.");
            }
        }
        const updated = await this.rolesRepository.update(id, dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "roles",
            registroId: updated.id,
            valorAnterior: {
                nombre: role.nombre,
                descripcion: role.descripcion,
                activo: role.activo
            },
            valorNuevo: {
                nombre: updated.nombre,
                descripcion: updated.descripcion,
                activo: updated.activo
            },
            direccionIp: ip
        });
        return updated;
    }
    async delete(id, actorId, ip) {
        const role = await this.rolesRepository.findById(id);
        if (!role) {
            throw new _common.NotFoundException("Rol no encontrado.");
        }
        if (role.esSistema || (0, _rolesconstants.esRolDelSistema)(role.nombre)) {
            throw new _common.BadRequestException("Los roles del sistema no se pueden eliminar ni renombrar.");
        }
        const assignedUsers = await this.rolesRepository.countAssignedUsers(id);
        if (assignedUsers > 0) {
            throw new _common.BadRequestException("No se puede desactivar un rol que tiene cuentas asignadas.");
        }
        // Desactivamos el rol
        await this.rolesRepository.update(id, {
            activo: false
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "roles",
            registroId: id,
            valorAnterior: {
                activo: role.activo
            },
            valorNuevo: {
                activo: false
            },
            direccionIp: ip
        });
        return {
            message: "Rol desactivado exitosamente"
        };
    }
    /** RF-002 V2 (Roles-Menú): define qué opciones de menú ve y usa el rol. */ async assignMenus(rolId, dto, actorId, ip) {
        const role = await this.rolesRepository.findById(rolId);
        if (!role) {
            throw new _common.NotFoundException("Rol no encontrado.");
        }
        if (role.nombre === "Administrador") {
            throw new _common.BadRequestException("El rol Administrador tiene acceso a todos los menús.");
        }
        const menuIds = [
            ...new Set(dto.menuIds)
        ];
        if (await this.rolesRepository.countMenusVigentes(menuIds) !== menuIds.length) {
            throw new _common.BadRequestException("Uno de los menús no existe o no está vigente.");
        }
        await this.rolesRepository.assignMenus(rolId, menuIds, actorId);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "rol_menus",
            registroId: rolId,
            valorAnterior: {
                menus: role.menus
            },
            valorNuevo: {
                menus: menuIds
            },
            direccionIp: ip
        });
        return {
            message: "Menús asignados al rol.",
            count: menuIds.length
        };
    }
    constructor(rolesRepository, auditService){
        this.rolesRepository = rolesRepository;
        this.auditService = auditService;
    }
};
RolesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _rolesrepository.RolesRepository === "undefined" ? Object : _rolesrepository.RolesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], RolesService);

//# sourceMappingURL=roles.service.js.map