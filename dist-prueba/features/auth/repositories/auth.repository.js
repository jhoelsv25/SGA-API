"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthRepository", {
    enumerable: true,
    get: function() {
        return AuthRepository;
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
let AuthRepository = class AuthRepository {
    async findUserByUsername(username) {
        const limpio = username.trim();
        const [row] = await this.db.select({
            usuario: _schema.usuarios
        }).from(_schema.usuarios).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id))// El login acepta tanto nombre_usuario (sin distinguir mayúsculas) como DNI (numero_documento).
        .where((0, _drizzleorm.and)((0, _drizzleorm.or)((0, _drizzleorm.sql)`lower(${_schema.usuarios.nombreUsuario}) = ${limpio.toLowerCase()}`, (0, _drizzleorm.eq)(_schema.personas.numeroDocumento, limpio)), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        return row?.usuario ?? null;
    }
    async findUserById(id) {
        const [user] = await this.db.select().from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, id), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        return user ?? null;
    }
    async findUserWithPersonaByUsername(username) {
        const [result] = await this.db.select({
            id: _schema.usuarios.id,
            personaId: _schema.personas.id,
            nombreUsuario: _schema.usuarios.nombreUsuario,
            fechaNacimiento: _schema.personas.fechaNacimiento
        }).from(_schema.usuarios).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.or)((0, _drizzleorm.eq)((0, _drizzleorm.sql)`LOWER(${_schema.usuarios.nombreUsuario})`, username), (0, _drizzleorm.eq)(_schema.personas.numeroDocumento, username)), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        return result ?? null;
    }
    async findPersonaById(personaId) {
        const [persona] = await this.db.select().from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.id, personaId)).limit(1);
        return persona ?? null;
    }
    async findRoleById(rolId) {
        const [role] = await this.db.select().from(_schema.roles).where((0, _drizzleorm.eq)(_schema.roles.id, rolId)).limit(1);
        return role ?? null;
    }
    /** Roles vigentes del usuario, el principal primero. */ async findUserRoles(userId) {
        return this.db.select({
            rolId: _schema.usuarioRoles.rolId,
            nombre: _schema.roles.nombre,
            esSistema: _schema.roles.esSistema,
            esPrincipal: _schema.usuarioRoles.esPrincipal
        }).from(_schema.usuarioRoles).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, _schema.roles.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, userId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true))).orderBy((0, _drizzleorm.desc)(_schema.usuarioRoles.esPrincipal), _schema.roles.nombre);
    }
    async findInstitution() {
        const [inst] = await this.db.select({
            id: _schema.institucion.id,
            nombre: _schema.institucion.nombre
        }).from(_schema.institucion).limit(1);
        return inst ?? null;
    }
    async updateLoginAttempts(userId, attempts, blockAccount) {
        await this.db.update(_schema.usuarios).set({
            intentosFallidos: attempts,
            ...blockAccount ? {
                estado: "bloqueado"
            } : {},
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.usuarios.id, userId));
    }
    async resetLoginAttempts(userId) {
        await this.db.update(_schema.usuarios).set({
            intentosFallidos: 0,
            ultimoAcceso: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.usuarios.id, userId));
    }
    async createSession(data) {
        await this.db.insert(_schema.sesiones).values({
            usuarioId: data.usuarioId,
            tokenHash: data.tokenHash,
            direccionIp: data.direccionIp ?? null,
            navegador: data.navegador ?? null,
            expiraEn: data.expiraEn
        });
    }
    async hasPreviousSessionFromIp(userId, ipAddress) {
        const [row] = await this.db.select({
            id: _schema.sesiones.id
        }).from(_schema.sesiones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesiones.usuarioId, userId), (0, _drizzleorm.eq)(_schema.sesiones.direccionIp, ipAddress))).limit(1);
        return Boolean(row);
    }
    async closeSession(tokenHash) {
        await this.db.update(_schema.sesiones).set({
            cerradaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.sesiones.tokenHash, tokenHash));
    }
    async isSessionClosed(tokenHash) {
        const [row] = await this.db.select({
            cerradaEn: _schema.sesiones.cerradaEn
        }).from(_schema.sesiones).where((0, _drizzleorm.eq)(_schema.sesiones.tokenHash, tokenHash)).limit(1);
        return Boolean(row?.cerradaEn);
    }
    async validarJwtUsuario(usuarioId, tokenHash) {
        const payload = {
            usuarioId,
            tokenHash
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_validar_jwt_usuario(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado ?? {
            sesionCerrada: false,
            usuario: null,
            roles: []
        };
    }
    async obtenerContextoSesion(usuarioId, rolId) {
        const payload = {
            usuarioId,
            rolId: rolId ?? null
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_obtener_contexto_sesion(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado ?? null;
    }
    async obtenerPrimerasRutasWebPorModulo(moduloIds) {
        const rutasPorModulo = new Map();
        if (moduloIds.length === 0) return rutasPorModulo;
        const rows = await this.db.select({
            moduloId: _schema.menus.moduloId,
            ruta: _schema.menus.ruta
        }).from(_schema.menus).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.menus.moduloId, moduloIds), (0, _drizzleorm.eq)(_schema.menus.vigente, true), (0, _drizzleorm.sql)`'web' = ANY(${_schema.menus.aplicaciones})`)).orderBy((0, _drizzleorm.asc)(_schema.menus.orden));
        for (const row of rows){
            if (row.ruta && !rutasPorModulo.has(row.moduloId)) {
                rutasPorModulo.set(row.moduloId, row.ruta);
            }
        }
        return rutasPorModulo;
    }
    async getUserModules(rolId, esSistema) {
        const baseModules = esSistema ? await this.db.select({
            id: _schema.modulos.id,
            nombre: _schema.modulos.nombre,
            codigo: _schema.modulos.codigo,
            icono: _schema.modulos.icono
        }).from(_schema.modulos).where((0, _drizzleorm.eq)(_schema.modulos.vigente, true)).orderBy(_schema.modulos.orden) : await this.db.selectDistinct({
            id: _schema.modulos.id,
            nombre: _schema.modulos.nombre,
            codigo: _schema.modulos.codigo,
            icono: _schema.modulos.icono,
            orden: _schema.modulos.orden
        }).from(_schema.rolMenus).innerJoin(_schema.menus, (0, _drizzleorm.eq)(_schema.rolMenus.menuId, _schema.menus.id)).innerJoin(_schema.modulos, (0, _drizzleorm.eq)(_schema.menus.moduloId, _schema.modulos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.rolMenus.rolId, rolId), (0, _drizzleorm.eq)(_schema.menus.vigente, true), (0, _drizzleorm.eq)(_schema.modulos.vigente, true), (0, _drizzleorm.sql)`'web' = ANY(${_schema.menus.aplicaciones})`)).orderBy(_schema.modulos.orden);
        const rutasPorModulo = await this.obtenerPrimerasRutasWebPorModulo(baseModules.map((mod)=>mod.id));
        return baseModules.map((mod)=>({
                id: mod.id,
                name: mod.nombre,
                code: mod.codigo,
                icon: mod.icono ?? undefined,
                path: rutasPorModulo.get(mod.id) ?? `/${mod.codigo}`
            }));
    }
    async getMenuRoutes(rolId, _esSistema) {
        const rows = await this.db.select({
            ruta: _schema.menus.ruta
        }).from(_schema.rolMenus).innerJoin(_schema.menus, (0, _drizzleorm.eq)(_schema.rolMenus.menuId, _schema.menus.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.rolMenus.rolId, rolId), (0, _drizzleorm.eq)(_schema.menus.vigente, true), (0, _drizzleorm.sql)`'web' = ANY(${_schema.menus.aplicaciones})`));
        return rows.flatMap((row)=>row.ruta ? [
                row.ruta
            ] : []);
    }
    async updatePassword(userId, newHash) {
        await this.db.update(_schema.usuarios).set({
            contrasenaHash: newHash,
            debeCambiarContrasena: false,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.usuarios.id, userId));
    }
    async closeOtherSessions(userId, currentTokenHash) {
        await this.db.update(_schema.sesiones).set({
            cerradaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesiones.usuarioId, userId), (0, _drizzleorm.ne)(_schema.sesiones.tokenHash, currentTokenHash), (0, _drizzleorm.isNull)(_schema.sesiones.cerradaEn)));
    }
    constructor(db){
        this.db = db;
    }
};
AuthRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AuthRepository);

//# sourceMappingURL=auth.repository.js.map