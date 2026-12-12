"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposRepository", {
    enumerable: true,
    get: function() {
        return EquiposRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _codigoequipoutil = require("../utils/codigo-equipo.util");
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
let EquiposRepository = class EquiposRepository {
    mapToDto(row) {
        return {
            id: row.id,
            nombre: row.nombre,
            ubicacion: row.ubicacion,
            tipo: row.tipo,
            proposito: row.proposito,
            usuariosPermitidos: row.usuariosPermitidos,
            numeroSerie: row.numeroSerie,
            autorizado: row.autorizado,
            autorizadoEn: row.autorizadoEn,
            autorizadoPorId: row.autorizadoPorId,
            activo: row.activo,
            ultimoAcceso: row.ultimoAcceso,
            creadoEn: row.creadoEn,
            actualizadoEn: row.actualizadoEn
        };
    }
    async findAll() {
        const rows = await this.db.select({
            equipo: _schema.equiposAutorizados,
            codigo: _schema.solicitudesKiosko.codigo,
            nombre: (0, _drizzleorm.sql)`CASE WHEN solicitudes_kiosko.id IS NOT NULL THEN
          COALESCE(solicitudes_kiosko.nombre, 'Kiosko ' || (SELECT count(*) FROM solicitudes_kiosko x
            WHERE x.solicitado_en <= solicitudes_kiosko.solicitado_en)) END`
        }).from(_schema.equiposAutorizados).leftJoin(_schema.solicitudesKiosko, (0, _drizzleorm.eq)(_schema.solicitudesKiosko.secretoHash, _schema.equiposAutorizados.tokenAutorizacion)).where((0, _drizzleorm.isNull)(_schema.equiposAutorizados.eliminadoEn)).orderBy(_schema.equiposAutorizados.creadoEn);
        return rows.map(({ equipo, codigo, nombre })=>({
                ...this.mapToDto(equipo),
                // La computadora que hoy opera este kiosko
                computadora: equipo.tokenAutorizacion ? {
                    codigo: codigo ?? (0, _codigoequipoutil.codigoDeEquipo)(equipo.tokenAutorizacion),
                    nombre
                } : null
            }));
    }
    async findById(id) {
        const [row] = await this.db.select().from(_schema.equiposAutorizados).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.equiposAutorizados.id, id), (0, _drizzleorm.isNull)(_schema.equiposAutorizados.eliminadoEn))).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async findByName(nombre) {
        const [row] = await this.db.select().from(_schema.equiposAutorizados).where((0, _drizzleorm.and)((0, _drizzleorm.ilike)(_schema.equiposAutorizados.nombre, nombre.trim()), (0, _drizzleorm.isNull)(_schema.equiposAutorizados.eliminadoEn))).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async findByTokenHash(tokenHash) {
        const [row] = await this.db.select().from(_schema.equiposAutorizados).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.equiposAutorizados.tokenAutorizacion, tokenHash), (0, _drizzleorm.isNull)(_schema.equiposAutorizados.eliminadoEn))).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async create(dto) {
        const [row] = await this.db.insert(_schema.equiposAutorizados).values({
            nombre: dto.nombre.trim(),
            ubicacion: dto.ubicacion.trim(),
            tipo: dto.tipo,
            proposito: dto.proposito,
            usuariosPermitidos: dto.usuariosPermitidos.trim(),
            numeroSerie: dto.numeroSerie?.trim() ?? null,
            activo: true,
            autorizado: false
        }).returning();
        return this.mapToDto(row);
    }
    async update(id, dto) {
        const [row] = await this.db.update(_schema.equiposAutorizados).set({
            nombre: dto.nombre.trim(),
            ubicacion: dto.ubicacion.trim(),
            usuariosPermitidos: dto.usuariosPermitidos.trim(),
            numeroSerie: dto.numeroSerie?.trim() ?? null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.equiposAutorizados.id, id)).returning();
        return this.mapToDto(row);
    }
    async toggleActivo(id, activo) {
        const [row] = await this.db.update(_schema.equiposAutorizados).set({
            activo,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.equiposAutorizados.id, id)).returning();
        return this.mapToDto(row);
    }
    async authorize(id, tokenHash, usuarioId) {
        // Un navegador identifica a un solo equipo: si tenía otro, ese queda sin autorizar
        await this.db.update(_schema.equiposAutorizados).set({
            autorizado: false,
            tokenAutorizacion: null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.equiposAutorizados.tokenAutorizacion, tokenHash), (0, _drizzleorm.ne)(_schema.equiposAutorizados.id, id)));
        const [row] = await this.db.update(_schema.equiposAutorizados).set({
            autorizado: true,
            tokenAutorizacion: tokenHash,
            autorizadoPorId: usuarioId,
            autorizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.equiposAutorizados.id, id)).returning();
        return this.mapToDto(row);
    }
    /** Quita la autorización solo si el equipo sigue en manos de esa llave. */ async revocar(id, tokenHash) {
        await this.db.update(_schema.equiposAutorizados).set({
            autorizado: false,
            tokenAutorizacion: null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.equiposAutorizados.id, id), (0, _drizzleorm.eq)(_schema.equiposAutorizados.tokenAutorizacion, tokenHash)));
    }
    async updateLastAccess(id) {
        await this.db.update(_schema.equiposAutorizados).set({
            ultimoAcceso: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.equiposAutorizados.id, id));
    }
    constructor(db){
        this.db = db;
    }
};
EquiposRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], EquiposRepository);

//# sourceMappingURL=equipos.repository.js.map