"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "VariablesSistemaRepository", {
    enumerable: true,
    get: function() {
        return VariablesSistemaRepository;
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
let VariablesSistemaRepository = class VariablesSistemaRepository {
    mapRow(row) {
        const v = row.variable;
        let actualizadoPorNombre = null;
        if (row.persona) {
            actualizadoPorNombre = `${row.persona.nombres} ${row.persona.apellidoPaterno}`.trim();
        } else if (row.usuario) {
            actualizadoPorNombre = row.usuario.nombreUsuario;
        }
        return {
            id: v.id,
            codigo: v.codigo,
            descripcion: v.descripcion,
            modulo: v.modulo,
            tipo: v.tipo,
            valor: v.valor,
            unidad: v.unidad,
            valorMinimo: v.valorMinimo !== null ? Number(v.valorMinimo) : null,
            valorMaximo: v.valorMaximo !== null ? Number(v.valorMaximo) : null,
            editable: v.editable,
            cargaEnAplicacion: v.cargaEnAplicacion,
            vigente: v.vigente,
            motivoCambio: v.motivoCambio,
            actualizadoPorId: v.actualizadoPorId,
            actualizadoPorNombre,
            creadoEn: v.creadoEn
        };
    }
    async findVigentes(modulo) {
        const conditions = [
            (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true)
        ];
        if (modulo) {
            conditions.push((0, _drizzleorm.eq)(_schema.variablesSistema.modulo, modulo));
        }
        const rows = await this.db.select({
            variable: _schema.variablesSistema,
            usuario: _schema.usuarios,
            persona: _schema.personas
        }).from(_schema.variablesSistema).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.variablesSistema.actualizadoPorId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...conditions)).orderBy(_schema.variablesSistema.modulo, _schema.variablesSistema.codigo);
        return rows.map((r)=>this.mapRow(r));
    }
    async findByCodigoVigente(codigo) {
        const [row] = await this.db.select({
            variable: _schema.variablesSistema,
            usuario: _schema.usuarios,
            persona: _schema.personas
        }).from(_schema.variablesSistema).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.variablesSistema.actualizadoPorId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, codigo), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
        if (!row) return null;
        return this.mapRow(row);
    }
    async findHistorialByCodigo(codigo) {
        const rows = await this.db.select({
            variable: _schema.variablesSistema,
            usuario: _schema.usuarios,
            persona: _schema.personas
        }).from(_schema.variablesSistema).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.variablesSistema.actualizadoPorId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, codigo)).orderBy((0, _drizzleorm.desc)(_schema.variablesSistema.creadoEn), (0, _drizzleorm.desc)(_schema.variablesSistema.id));
        return rows.map((r)=>this.mapRow(r));
    }
    async findPesosNotaVigentes() {
        const rows = await this.db.select({
            variable: _schema.variablesSistema,
            usuario: _schema.usuarios,
            persona: _schema.personas
        }).from(_schema.variablesSistema).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.variablesSistema.actualizadoPorId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.like)(_schema.variablesSistema.codigo, "nota.peso_%"), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true)));
        return rows.map((r)=>this.mapRow(r));
    }
    async findCodigosCatalogo(lista) {
        const rows = await this.db.select({
            codigo: _schema.valoresCatalogo.codigo
        }).from(_schema.valoresCatalogo).where((0, _drizzleorm.eq)(_schema.valoresCatalogo.lista, lista));
        return rows.map((r)=>r.codigo);
    }
    async crearNuevaVersion(params) {
        const [creada] = await this.crearVersiones([
            params
        ]);
        return creada;
    }
    /** Versiona varias variables en una sola transacción: o cambian todas o ninguna. */ async crearVersiones(cambios) {
        return await this.db.transaction(async (tx)=>{
            const creadas = [];
            for (const params of cambios){
                await tx.update(_schema.variablesSistema).set({
                    vigente: false
                }).where((0, _drizzleorm.eq)(_schema.variablesSistema.id, params.variableActualId));
                const [inserted] = await tx.insert(_schema.variablesSistema).values({
                    codigo: params.codigo,
                    descripcion: params.descripcion,
                    modulo: params.modulo,
                    tipo: params.tipo,
                    valor: params.valor,
                    unidad: params.unidad,
                    valorMinimo: params.valorMinimo !== null ? String(params.valorMinimo) : null,
                    valorMaximo: params.valorMaximo !== null ? String(params.valorMaximo) : null,
                    editable: params.editable,
                    cargaEnAplicacion: params.cargaEnAplicacion,
                    vigente: true,
                    motivoCambio: params.motivoCambio,
                    actualizadoPorId: params.actualizadoPorId
                }).returning();
                creadas.push({
                    id: inserted.id,
                    codigo: inserted.codigo,
                    descripcion: inserted.descripcion,
                    modulo: inserted.modulo,
                    tipo: inserted.tipo,
                    valor: inserted.valor,
                    unidad: inserted.unidad,
                    valorMinimo: inserted.valorMinimo !== null ? Number(inserted.valorMinimo) : null,
                    valorMaximo: inserted.valorMaximo !== null ? Number(inserted.valorMaximo) : null,
                    editable: inserted.editable,
                    cargaEnAplicacion: inserted.cargaEnAplicacion,
                    vigente: inserted.vigente,
                    motivoCambio: inserted.motivoCambio,
                    actualizadoPorId: inserted.actualizadoPorId,
                    creadoEn: inserted.creadoEn
                });
            }
            return creadas;
        });
    }
    constructor(db){
        this.db = db;
    }
};
VariablesSistemaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], VariablesSistemaRepository);

//# sourceMappingURL=variables-sistema.repository.js.map