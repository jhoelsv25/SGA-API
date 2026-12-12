"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PlanEstudiosRepository", {
    enumerable: true,
    get: function() {
        return PlanEstudiosRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _cursos = require("../../cursos");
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
let PlanEstudiosRepository = class PlanEstudiosRepository {
    mapRowToDto(row) {
        const area = row.curso.areaCurricular;
        return {
            id: row.plan.id,
            gradoId: row.plan.gradoId,
            cursoId: row.plan.cursoId,
            horasSemanales: row.plan.horasSemanales,
            activo: row.plan.activo,
            curso: {
                id: row.curso.id,
                codigo: row.curso.codigo,
                nombre: row.curso.nombre,
                areaCurricular: area,
                areaCurricularNombre: _cursos.AREA_CURRICULAR_LABELS[area] ?? row.curso.areaCurricular,
                descripcion: row.curso.descripcion,
                colorHex: row.curso.colorHex,
                activo: row.curso.eliminadoEn === null,
                eliminadoEn: row.curso.eliminadoEn,
                creadoEn: row.curso.creadoEn,
                actualizadoEn: row.curso.actualizadoEn
            }
        };
    }
    async findByGradoId(gradoId) {
        const rows = await this.db.select({
            plan: _schema.planEstudios,
            curso: _schema.cursos
        }).from(_schema.planEstudios).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursos.id)).where((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, gradoId)).orderBy((0, _drizzleorm.asc)(_schema.cursos.areaCurricular), (0, _drizzleorm.asc)(_schema.cursos.nombre));
        return rows.map((r)=>this.mapRowToDto(r));
    }
    async findById(id) {
        const rows = await this.db.select({
            plan: _schema.planEstudios,
            curso: _schema.cursos
        }).from(_schema.planEstudios).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursos.id)).where((0, _drizzleorm.eq)(_schema.planEstudios.id, id)).limit(1);
        if (rows.length === 0) return null;
        return this.mapRowToDto(rows[0]);
    }
    async findByGradoAndCurso(gradoId, cursoId) {
        const rows = await this.db.select({
            plan: _schema.planEstudios,
            curso: _schema.cursos
        }).from(_schema.planEstudios).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, gradoId), (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, cursoId))).limit(1);
        if (rows.length === 0) return null;
        return this.mapRowToDto(rows[0]);
    }
    async create(gradoId, cursoId, horasSemanales) {
        const [inserted] = await this.db.insert(_schema.planEstudios).values({
            gradoId,
            cursoId,
            horasSemanales,
            activo: true
        }).returning();
        const created = await this.findById(inserted.id);
        if (!created) {
            throw new Error("No se pudo recuperar el curso insertado en el plan de estudios.");
        }
        return created;
    }
    async updateHoras(id, horasSemanales) {
        const [updated] = await this.db.update(_schema.planEstudios).set({
            horasSemanales
        }).where((0, _drizzleorm.eq)(_schema.planEstudios.id, id)).returning();
        if (!updated) return null;
        return this.findById(updated.id);
    }
    async delete(id) {
        const result = await this.db.delete(_schema.planEstudios).where((0, _drizzleorm.eq)(_schema.planEstudios.id, id)).returning();
        return result.length > 0;
    }
    async hasCargaAcademicaEnGrado(gradoId, cursoId) {
        const result = await this.db.select({
            id: _schema.cursosSeccion.id
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, _schema.aniosAcademicos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, cursoId), (0, _drizzleorm.eq)(_schema.secciones.gradoId, gradoId), (0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "en_curso"))).limit(1);
        return result.length > 0;
    }
    async copyPlan(origenGradoId, destinoGradoId) {
        return this.db.transaction(async (tx)=>{
            // Obtener cursos activos del origen dentro de la transacción
            const sourceRows = await tx.select({
                plan: _schema.planEstudios,
                curso: _schema.cursos
            }).from(_schema.planEstudios).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, origenGradoId), (0, _drizzleorm.isNull)(_schema.cursos.eliminadoEn)));
            if (sourceRows.length === 0) {
                return [];
            }
            const valuesToInsert = sourceRows.map((r)=>({
                    gradoId: destinoGradoId,
                    cursoId: r.plan.cursoId,
                    horasSemanales: r.plan.horasSemanales,
                    activo: true
                }));
            await tx.insert(_schema.planEstudios).values(valuesToInsert);
            // Leer el plan resultante fuera de la transacción para el JOIN con cursos
            return this.findByGradoId(destinoGradoId);
        });
    }
    constructor(db){
        this.db = db;
    }
};
PlanEstudiosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], PlanEstudiosRepository);

//# sourceMappingURL=plan-estudios.repository.js.map