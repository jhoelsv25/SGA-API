"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GradosRepository", {
    enumerable: true,
    get: function() {
        return GradosRepository;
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
let GradosRepository = class GradosRepository {
    mapToDto(row) {
        return {
            id: row.id,
            numero: row.numero,
            nombre: row.nombre,
            creadoEn: row.creadoEn,
            actualizadoEn: row.actualizadoEn
        };
    }
    async findAll() {
        const rows = await this.db.select().from(_schema.grados).orderBy((0, _drizzleorm.asc)(_schema.grados.numero));
        return rows.map((r)=>this.mapToDto(r));
    }
    async findById(id) {
        const [row] = await this.db.select().from(_schema.grados).where((0, _drizzleorm.eq)(_schema.grados.id, id)).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async findByNumero(numero) {
        const [row] = await this.db.select().from(_schema.grados).where((0, _drizzleorm.eq)(_schema.grados.numero, numero)).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async updateNombre(id, nombre) {
        const [row] = await this.db.update(_schema.grados).set({
            nombre,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.grados.id, id)).returning();
        if (!row) return null;
        return this.mapToDto(row);
    }
    constructor(db){
        this.db = db;
    }
};
GradosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], GradosRepository);

//# sourceMappingURL=grados.repository.js.map