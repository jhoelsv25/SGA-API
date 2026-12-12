"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TurnosRepository", {
    enumerable: true,
    get: function() {
        return TurnosRepository;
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
let TurnosRepository = class TurnosRepository {
    mapToDto(row) {
        return {
            id: row.id,
            aplicaA: row.aplicaA,
            tipoPersona: row.aplicaA,
            horaEntrada: row.horaEntrada,
            horaSalida: row.horaSalida,
            ventanaEntradaInicio: row.ventanaEntradaInicio ?? row.horaEntrada,
            ventanaEntradaFin: row.ventanaEntradaFin ?? row.horaEntrada,
            ventanaSalidaInicio: row.ventanaSalidaInicio ?? row.horaSalida,
            ventanaSalidaFin: row.ventanaSalidaFin ?? row.horaSalida,
            toleranciaMin: row.toleranciaMin,
            toleranciaMinutos: row.toleranciaMin,
            diasLaborables: row.diasLaborables,
            activo: row.activo,
            creadoEn: row.creadoEn,
            actualizadoEn: row.actualizadoEn
        };
    }
    async findAll() {
        const rows = await this.db.select().from(_schema.turnos).orderBy(_schema.turnos.creadoEn);
        return rows.map((r)=>this.mapToDto(r));
    }
    async findById(id) {
        const [row] = await this.db.select().from(_schema.turnos).where((0, _drizzleorm.eq)(_schema.turnos.id, id)).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async findByAplicaA(aplicaA) {
        const [row] = await this.db.select().from(_schema.turnos).where((0, _drizzleorm.eq)(_schema.turnos.aplicaA, aplicaA)).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async create(dto) {
        const [row] = await this.db.insert(_schema.turnos).values({
            aplicaA: dto.aplicaA,
            horaEntrada: dto.horaEntrada,
            horaSalida: dto.horaSalida,
            ventanaEntradaInicio: dto.ventanaEntradaInicio,
            ventanaEntradaFin: dto.ventanaEntradaFin,
            ventanaSalidaInicio: dto.ventanaSalidaInicio,
            ventanaSalidaFin: dto.ventanaSalidaFin,
            toleranciaMin: dto.toleranciaMin,
            diasLaborables: dto.diasLaborables,
            activo: true
        }).returning();
        return this.mapToDto(row);
    }
    async update(id, dto) {
        const [row] = await this.db.update(_schema.turnos).set({
            horaEntrada: dto.horaEntrada,
            horaSalida: dto.horaSalida,
            ventanaEntradaInicio: dto.ventanaEntradaInicio,
            ventanaEntradaFin: dto.ventanaEntradaFin,
            ventanaSalidaInicio: dto.ventanaSalidaInicio,
            ventanaSalidaFin: dto.ventanaSalidaFin,
            toleranciaMin: dto.toleranciaMin,
            diasLaborables: dto.diasLaborables,
            ...dto.activo !== undefined ? {
                activo: dto.activo
            } : {},
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.turnos.id, id)).returning();
        return this.mapToDto(row);
    }
    async toggleActivo(id, activo) {
        const [row] = await this.db.update(_schema.turnos).set({
            activo,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.turnos.id, id)).returning();
        return this.mapToDto(row);
    }
    constructor(db){
        this.db = db;
    }
};
TurnosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], TurnosRepository);

//# sourceMappingURL=turnos.repository.js.map