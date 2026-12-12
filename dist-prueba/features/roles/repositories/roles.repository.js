"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RolesRepository", {
    enumerable: true,
    get: function() {
        return RolesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let RolesRepository = class RolesRepository {
    async findAll(soloActivos) {
        const conditions = [];
        if (soloActivos) {
            conditions.push((0, _drizzleorm.eq)(_schema.roles.activo, true));
        }
        const rolesList = await this.db.select({
            id: _schema.roles.id,
            nombre: _schema.roles.nombre,
            descripcion: _schema.roles.descripcion,
            esSistema: _schema.roles.esSistema,
            activo: _schema.roles.activo,
            creadoEn: _schema.roles.creadoEn,
            actualizadoEn: _schema.roles.actualizadoEn
        }).from(_schema.roles).where(conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined).orderBy(_schema.roles.nombre);
        // Conteo de cuentas por rol: RF-002 V2, cuenta los roles vigentes
        // (principal o adicional) de usuario_roles
        const counts = await this.db.select({
            rolId: _schema.usuarioRoles.rolId,
            count: (0, _drizzleorm.count)(_schema.usuarioRoles.usuarioId)
        }).from(_schema.usuarioRoles).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).groupBy(_schema.usuarioRoles.rolId);
        const countsMap = new Map();
        for (const c of counts){
            countsMap.set(c.rolId, Number(c.count));
        }
        return rolesList.map((r)=>({
                ...r,
                usuariosCount: countsMap.get(r.id) ?? 0
            }));
    }
    async findById(id) {
        const [role] = await this.db.select().from(_schema.roles).where((0, _drizzleorm.eq)(_schema.roles.id, id)).limit(1);
        if (!role) {
            return null;
        }
        const userCountResult = await this.countAssignedUsers(id);
        // RF-002 V2 (Roles-Menú): opciones de menú asignadas al rol
        const asignados = await this.db.select({
            menuId: _schema.rolMenus.menuId
        }).from(_schema.rolMenus).where((0, _drizzleorm.eq)(_schema.rolMenus.rolId, id));
        return {
            id: role.id,
            nombre: role.nombre,
            descripcion: role.descripcion,
            esSistema: role.esSistema,
            activo: role.activo,
            usuariosCount: userCountResult,
            creadoEn: role.creadoEn,
            actualizadoEn: role.actualizadoEn,
            menus: asignados.map((m)=>m.menuId)
        };
    }
    async findByName(name) {
        const [role] = await this.db.select().from(_schema.roles).where((0, _drizzleorm.ilike)(_schema.roles.nombre, name.trim())).limit(1);
        if (!role) {
            return null;
        }
        return {
            id: role.id,
            nombre: role.nombre,
            descripcion: role.descripcion,
            esSistema: role.esSistema,
            activo: role.activo,
            creadoEn: role.creadoEn,
            actualizadoEn: role.actualizadoEn
        };
    }
    async create(data) {
        const [created] = await this.db.insert(_schema.roles).values({
            nombre: data.nombre.trim(),
            descripcion: data.descripcion?.trim() ?? null,
            esSistema: data.esSistema ?? false,
            activo: true
        }).returning();
        return {
            id: created.id,
            nombre: created.nombre,
            descripcion: created.descripcion,
            esSistema: created.esSistema,
            activo: created.activo,
            usuariosCount: 0,
            creadoEn: created.creadoEn,
            actualizadoEn: created.actualizadoEn
        };
    }
    async update(id, data) {
        const updateValues = {
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        };
        if (data.nombre !== undefined) {
            updateValues.nombre = data.nombre.trim();
        }
        if (data.descripcion !== undefined) {
            updateValues.descripcion = data.descripcion?.trim() ?? null;
        }
        if (data.activo !== undefined) {
            updateValues.activo = data.activo;
        }
        const [updated] = await this.db.update(_schema.roles).set(updateValues).where((0, _drizzleorm.eq)(_schema.roles.id, id)).returning();
        const userCount = await this.countAssignedUsers(id);
        return {
            id: updated.id,
            nombre: updated.nombre,
            descripcion: updated.descripcion,
            esSistema: updated.esSistema,
            activo: updated.activo,
            usuariosCount: userCount,
            creadoEn: updated.creadoEn,
            actualizadoEn: updated.actualizadoEn
        };
    }
    async countAssignedUsers(rolId) {
        // RF-002 V2: cuentas que tienen este rol vigente, sea principal o adicional
        const [result] = await this.db.select({
            count: (0, _drizzleorm.count)(_schema.usuarioRoles.usuarioId)
        }).from(_schema.usuarioRoles).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, rolId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
        return Number(result?.count ?? 0);
    }
    async countMenusVigentes(menuIds) {
        if (menuIds.length === 0) return 0;
        const [result] = await this.db.select({
            total: (0, _drizzleorm.count)(_schema.menus.id)
        }).from(_schema.menus).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.menus.id, menuIds), (0, _drizzleorm.eq)(_schema.menus.vigente, true)));
        return Number(result?.total ?? 0);
    }
    async assignMenus(rolId, menuIds, actorId) {
        await this.db.transaction(async (tx)=>{
            await tx.delete(_schema.rolMenus).where((0, _drizzleorm.eq)(_schema.rolMenus.rolId, rolId));
            if (menuIds.length > 0) {
                await tx.insert(_schema.rolMenus).values(menuIds.map((menuId)=>({
                        rolId,
                        menuId,
                        asignadoPorId: actorId
                    })));
            }
        });
    }
    constructor(db){
        this.db = db;
    }
};
RolesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], RolesRepository);

//# sourceMappingURL=roles.repository.js.map