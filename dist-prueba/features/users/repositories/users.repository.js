"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UsersRepository", {
    enumerable: true,
    get: function() {
        return UsersRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _mapuserresult = /*#__PURE__*/ _interop_require_wildcard(require("./users/map-user-result"));
const _findtiposfichavigente = /*#__PURE__*/ _interop_require_wildcard(require("./users/find-tipos-ficha-vigente"));
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
let UsersRepository = class UsersRepository {
    dependencias() {
        return {
            db: this.db
        };
    }
    llamadas() {
        return {
            mapUserResult: (row)=>this.mapUserResult(row),
            findUserById: (id)=>this.findUserById(id)
        };
    }
    mapUserResult(row) {
        return _mapuserresult.mapUserResult(row);
    }
    async findUserById(id) {
        return _mapuserresult.findUserById(this.dependencias(), this.llamadas(), id);
    }
    async findUserByPersonaId(personaId) {
        return _mapuserresult.findUserByPersonaId(this.dependencias(), this.llamadas(), personaId);
    }
    async findUserByUsername(username) {
        return _mapuserresult.findUserByUsername(this.dependencias(), this.llamadas(), username);
    }
    async findPersonaById(id) {
        return _mapuserresult.findPersonaById(this.dependencias(), id);
    }
    async findPersonaByDocumento(tipoDocumento, numeroDocumento) {
        return _mapuserresult.findPersonaByDocumento(this.dependencias(), tipoDocumento, numeroDocumento);
    }
    async existeCorreo(correo) {
        return _mapuserresult.existeCorreo(this.dependencias(), correo);
    }
    async isCargoVigente(cargoId) {
        return _mapuserresult.isCargoVigente(this.dependencias(), cargoId);
    }
    async findRolesSugeridosActivos(cargoId) {
        return _mapuserresult.findRolesSugeridosActivos(this.dependencias(), cargoId);
    }
    async registrarCuenta(data) {
        return _mapuserresult.registrarCuenta(this.dependencias(), data);
    }
    async syncPrincipalRole(userId, rolId, actorId) {
        return _mapuserresult.syncPrincipalRole(this.dependencias(), userId, rolId, actorId);
    }
    async findTiposFichaVigente(personaId) {
        return _findtiposfichavigente.findTiposFichaVigente(this.dependencias(), personaId);
    }
    async findRoles(userId, includeRetired) {
        return _findtiposfichavigente.findRoles(this.dependencias(), userId, includeRetired);
    }
    async addRole(userId, rolId, actorId) {
        return _findtiposfichavigente.addRole(this.dependencias(), userId, rolId, actorId);
    }
    async setPrincipalRole(userId, rolId) {
        return _findtiposfichavigente.setPrincipalRole(this.dependencias(), userId, rolId);
    }
    async retireRole(userId, rolId, actorId) {
        return _findtiposfichavigente.retireRole(this.dependencias(), userId, rolId, actorId);
    }
    async update(id, data) {
        return _findtiposfichavigente.update(this.dependencias(), this.llamadas(), id, data);
    }
    async findUsers(query) {
        return _findtiposfichavigente.findUsers(this.dependencias(), query);
    }
    async findEligiblePersonas(search) {
        return _findtiposfichavigente.findEligiblePersonas(this.dependencias(), search);
    }
    /** Tiene el rol Administrador, como principal o adicional vigente. */ async esAdministrador(userId) {
        const filas = await this.db.select({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).innerJoin(_schema.roles, (0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarios.rolId), (0, _drizzleorm.exists)(this.db.select({
            id: _schema.usuarioRoles.id
        }).from(_schema.usuarioRoles).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, _schema.roles.id), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)))))).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.id, userId), (0, _drizzleorm.eq)(_schema.roles.nombre, "Administrador"))).limit(1);
        return filas.length > 0;
    }
    async closeAllUserSessions(userId) {
        return _findtiposfichavigente.closeAllUserSessions(this.dependencias(), userId);
    }
    constructor(db){
        this.db = db;
    }
};
UsersRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], UsersRepository);

//# sourceMappingURL=users.repository.js.map