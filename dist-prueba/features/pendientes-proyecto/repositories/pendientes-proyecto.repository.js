"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PendientesProyectoRepository", {
    enumerable: true,
    get: function() {
        return PendientesProyectoRepository;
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
let PendientesProyectoRepository = class PendientesProyectoRepository {
    listar() {
        return this.db.select().from(_schema.pendientesProyecto).orderBy((0, _drizzleorm.asc)(_schema.pendientesProyecto.creadoEn), (0, _drizzleorm.asc)(_schema.pendientesProyecto.codigo));
    }
    async buscarPorId(id) {
        const [fila] = await this.db.select().from(_schema.pendientesProyecto).where((0, _drizzleorm.eq)(_schema.pendientesProyecto.id, id));
        return fila ?? null;
    }
    async existeCodigo(codigo) {
        const [fila] = await this.db.select({
            id: _schema.pendientesProyecto.id
        }).from(_schema.pendientesProyecto).where((0, _drizzleorm.sql)`lower(${_schema.pendientesProyecto.codigo}) = lower(${codigo})`).limit(1);
        return Boolean(fila);
    }
    async crear(datos) {
        const [fila] = await this.db.insert(_schema.pendientesProyecto).values(datos).returning();
        return fila;
    }
    async actualizar(id, datos) {
        const [fila] = await this.db.update(_schema.pendientesProyecto).set({
            ...datos,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.pendientesProyecto.id, id)).returning();
        return fila;
    }
    constructor(db){
        this.db = db;
    }
};
PendientesProyectoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], PendientesProyectoRepository);

//# sourceMappingURL=pendientes-proyecto.repository.js.map