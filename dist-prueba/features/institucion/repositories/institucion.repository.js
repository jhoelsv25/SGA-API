"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InstitucionRepository", {
    enumerable: true,
    get: function() {
        return InstitucionRepository;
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
let InstitucionRepository = class InstitucionRepository {
    mapToDto(row) {
        return {
            id: row.id,
            nombre: row.nombre,
            codigoModular: row.codigoModular,
            codigoLocal: row.codigoLocal,
            tipoGestion: row.tipoGestion,
            ugel: row.ugel,
            dre: row.dre,
            ugelDre: row.ugel && row.dre ? `${row.ugel} / ${row.dre}` : row.ugel || row.dre || null,
            director: row.director,
            direccion: row.direccion,
            distrito: row.distrito,
            provincia: row.provincia,
            departamento: row.departamento,
            telefono: row.telefono,
            correo: row.correo,
            logoUrl: row.logoUrl,
            radioGeocercaM: row.radioGeocercaM,
            creadoEn: row.creadoEn,
            actualizadoEn: row.actualizadoEn
        };
    }
    async get() {
        const [row] = await this.db.select().from(_schema.institucion).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async update(dto) {
        const [updated] = await this.db.update(_schema.institucion).set({
            nombre: dto.nombre,
            codigoModular: dto.codigoModular,
            codigoLocal: dto.codigoLocal ?? null,
            tipoGestion: dto.tipoGestion,
            ugel: dto.ugel ?? null,
            dre: dto.dre ?? null,
            director: dto.director ?? null,
            direccion: dto.direccion,
            distrito: dto.distrito ?? null,
            provincia: dto.provincia ?? null,
            departamento: dto.departamento ?? null,
            telefono: dto.telefono ?? null,
            correo: dto.correo ?? null,
            ...dto.logoUrl !== undefined ? {
                logoUrl: dto.logoUrl ?? null
            } : {},
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).returning();
        return this.mapToDto(updated);
    }
    async updateLogoUrl(logoUrl) {
        const [updated] = await this.db.update(_schema.institucion).set({
            logoUrl,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).returning();
        return this.mapToDto(updated);
    }
    constructor(db){
        this.db = db;
    }
};
InstitucionRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], InstitucionRepository);

//# sourceMappingURL=institucion.repository.js.map