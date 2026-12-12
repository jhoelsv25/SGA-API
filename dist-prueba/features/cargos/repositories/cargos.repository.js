"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargosRepository", {
    enumerable: true,
    get: function() {
        return CargosRepository;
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
let CargosRepository = class CargosRepository {
    async findAll(soloVigentes) {
        const rows = await this.db.select().from(_schema.cargos).where(soloVigentes ? (0, _drizzleorm.eq)(_schema.cargos.vigente, true) : undefined).orderBy(_schema.cargos.nombre);
        return this.enriquecer(rows);
    }
    async findById(id) {
        const [row] = await this.db.select().from(_schema.cargos).where((0, _drizzleorm.eq)(_schema.cargos.id, id)).limit(1);
        if (!row) return null;
        const [cargo] = await this.enriquecer([
            row
        ]);
        return cargo;
    }
    async findByName(nombre) {
        const [row] = await this.db.select({
            id: _schema.cargos.id
        }).from(_schema.cargos).where((0, _drizzleorm.sql)`lower(${_schema.cargos.nombre}) = lower(${nombre})`).limit(1);
        return row ?? null;
    }
    async create(data, rolesSugeridosIds) {
        return this.db.transaction(async (tx)=>{
            const [created] = await tx.insert(_schema.cargos).values({
                nombre: data.nombre,
                descripcion: data.descripcion ?? null
            }).returning({
                id: _schema.cargos.id
            });
            if (rolesSugeridosIds.length > 0) {
                await tx.insert(_schema.cargoRolesSugeridos).values(rolesSugeridosIds.map((rolId)=>({
                        cargoId: created.id,
                        rolId
                    })));
            }
            return created.id;
        });
    }
    async update(id, data, rolesSugeridosIds) {
        await this.db.transaction(async (tx)=>{
            await tx.update(_schema.cargos).set({
                ...data,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.cargos.id, id));
            if (rolesSugeridosIds !== undefined) {
                await tx.delete(_schema.cargoRolesSugeridos).where((0, _drizzleorm.eq)(_schema.cargoRolesSugeridos.cargoId, id));
                if (rolesSugeridosIds.length > 0) {
                    await tx.insert(_schema.cargoRolesSugeridos).values(rolesSugeridosIds.map((rolId)=>({
                            cargoId: id,
                            rolId
                        })));
                }
            }
        });
    }
    async setVigente(id, vigente) {
        await this.db.update(_schema.cargos).set({
            vigente,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.cargos.id, id));
    }
    async countPersonasVigentes(id) {
        const [result] = await this.db.select({
            total: (0, _drizzleorm.count)(_schema.personaCargos.id)
        }).from(_schema.personaCargos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.cargoId, id), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true)));
        return Number(result?.total ?? 0);
    }
    async countRolesActivos(ids) {
        if (ids.length === 0) return 0;
        const [result] = await this.db.select({
            total: (0, _drizzleorm.count)(_schema.roles.id)
        }).from(_schema.roles).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.roles.id, ids), (0, _drizzleorm.eq)(_schema.roles.activo, true)));
        return Number(result?.total ?? 0);
    }
    /** Agrega roles sugeridos y cantidad de personas vigentes a cada cargo. */ async enriquecer(rows) {
        if (rows.length === 0) return [];
        const ids = rows.map((r)=>r.id);
        const sugeridos = await this.db.select({
            cargoId: _schema.cargoRolesSugeridos.cargoId,
            id: _schema.roles.id,
            nombre: _schema.roles.nombre
        }).from(_schema.cargoRolesSugeridos).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.cargoRolesSugeridos.rolId, _schema.roles.id)).where((0, _drizzleorm.inArray)(_schema.cargoRolesSugeridos.cargoId, ids)).orderBy(_schema.roles.nombre);
        const personas = await this.db.select({
            cargoId: _schema.personaCargos.cargoId,
            total: (0, _drizzleorm.count)(_schema.personaCargos.id)
        }).from(_schema.personaCargos).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.personaCargos.cargoId, ids), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true))).groupBy(_schema.personaCargos.cargoId);
        const personasMap = new Map(personas.map((p)=>[
                p.cargoId,
                Number(p.total)
            ]));
        return rows.map((r)=>({
                id: r.id,
                nombre: r.nombre,
                descripcion: r.descripcion,
                vigente: r.vigente,
                rolesSugeridos: sugeridos.filter((s)=>s.cargoId === r.id).map((s)=>({
                        id: s.id,
                        nombre: s.nombre
                    })),
                personasCount: personasMap.get(r.id) ?? 0
            }));
    }
    constructor(db){
        this.db = db;
    }
};
CargosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CargosRepository);

//# sourceMappingURL=cargos.repository.js.map