"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CursosRepository", {
    enumerable: true,
    get: function() {
        return CursosRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _constants = require("../constants");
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
let CursosRepository = class CursosRepository {
    mapToDto(row) {
        const area = row.areaCurricular;
        return {
            id: row.id,
            codigo: row.codigo,
            nombre: row.nombre,
            areaCurricular: area,
            areaCurricularNombre: _constants.AREA_CURRICULAR_LABELS[area] ?? row.areaCurricular,
            descripcion: row.descripcion,
            colorHex: row.colorHex,
            activo: row.eliminadoEn === null,
            eliminadoEn: row.eliminadoEn,
            creadoEn: row.creadoEn,
            actualizadoEn: row.actualizadoEn
        };
    }
    async findAll(filter) {
        const conditions = [];
        if (filter?.estado === "activo") {
            conditions.push((0, _drizzleorm.isNull)(_schema.cursos.eliminadoEn));
        } else if (filter?.estado === "inactivo") {
            conditions.push((0, _drizzleorm.isNotNull)(_schema.cursos.eliminadoEn));
        }
        if (filter?.areaCurricular) {
            conditions.push((0, _drizzleorm.eq)(_schema.cursos.areaCurricular, filter.areaCurricular));
        }
        if (filter?.search?.trim()) {
            const term = `%${filter.search.trim()}%`;
            const searchCond = (0, _drizzleorm.or)((0, _drizzleorm.ilike)(_schema.cursos.nombre, term), (0, _drizzleorm.ilike)(_schema.cursos.codigo, term));
            if (searchCond) {
                conditions.push(searchCond);
            }
        }
        const rows = await this.db.select().from(_schema.cursos).where(conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined).orderBy((0, _drizzleorm.asc)(_schema.cursos.areaCurricular), (0, _drizzleorm.asc)(_schema.cursos.nombre));
        return rows.map((r)=>this.mapToDto(r));
    }
    async findById(id) {
        const [row] = await this.db.select().from(_schema.cursos).where((0, _drizzleorm.eq)(_schema.cursos.id, id)).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async findByCodigo(codigo, excludeId) {
        const conditions = [
            (0, _drizzleorm.sql)`upper(${_schema.cursos.codigo}) = upper(${codigo.trim()})`,
            (0, _drizzleorm.isNull)(_schema.cursos.eliminadoEn)
        ];
        if (excludeId) {
            conditions.push((0, _drizzleorm.sql)`${_schema.cursos.id} != ${excludeId}`);
        }
        const [row] = await this.db.select().from(_schema.cursos).where((0, _drizzleorm.and)(...conditions)).limit(1);
        if (!row) return null;
        return this.mapToDto(row);
    }
    async create(dto) {
        const [row] = await this.db.insert(_schema.cursos).values({
            codigo: dto.codigo.trim().toUpperCase(),
            nombre: dto.nombre.trim(),
            areaCurricular: dto.areaCurricular,
            descripcion: dto.descripcion?.trim() || null,
            colorHex: dto.colorHex || null
        }).returning();
        return this.mapToDto(row);
    }
    async update(id, dto) {
        const updateValues = {
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        };
        if (dto.codigo !== undefined) {
            updateValues.codigo = dto.codigo.trim().toUpperCase();
        }
        if (dto.nombre !== undefined) {
            updateValues.nombre = dto.nombre.trim();
        }
        if (dto.areaCurricular !== undefined) {
            updateValues.areaCurricular = dto.areaCurricular;
        }
        if (dto.descripcion !== undefined) {
            updateValues.descripcion = dto.descripcion?.trim() || null;
        }
        if (dto.colorHex !== undefined) {
            updateValues.colorHex = dto.colorHex || null;
        }
        const [row] = await this.db.update(_schema.cursos).set(updateValues).where((0, _drizzleorm.eq)(_schema.cursos.id, id)).returning();
        if (!row) return null;
        return this.mapToDto(row);
    }
    async softDelete(id) {
        const [row] = await this.db.update(_schema.cursos).set({
            eliminadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.cursos.id, id)).returning();
        if (!row) return null;
        return this.mapToDto(row);
    }
    async reactivate(id) {
        const [row] = await this.db.update(_schema.cursos).set({
            eliminadoEn: null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.cursos.id, id)).returning();
        if (!row) return null;
        return this.mapToDto(row);
    }
    async hasCargaAcademicaAnioEnCurso(cursoId) {
        const result = await this.db.select({
            id: _schema.cursosSeccion.id
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, _schema.aniosAcademicos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, cursoId), (0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "en_curso"))).limit(1);
        return result.length > 0;
    }
    constructor(db){
        this.db = db;
    }
};
CursosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CursosRepository);

//# sourceMappingURL=cursos.repository.js.map