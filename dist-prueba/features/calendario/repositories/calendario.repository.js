"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CalendarioRepository", {
    enumerable: true,
    get: function() {
        return CalendarioRepository;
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
let CalendarioRepository = class CalendarioRepository {
    async listarEnRango(anioAcademicoId, desde, hasta) {
        const rows = await this.db.select().from(_schema.calendarioEventos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.calendarioEventos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.lte)(_schema.calendarioEventos.fechaInicio, hasta), (0, _drizzleorm.gte)(_schema.calendarioEventos.fechaFin, desde))).orderBy((0, _drizzleorm.asc)(_schema.calendarioEventos.fechaInicio), (0, _drizzleorm.asc)(_schema.calendarioEventos.titulo));
        return rows.map((row)=>this.map(row));
    }
    async findById(id) {
        const [row] = await this.db.select().from(_schema.calendarioEventos).where((0, _drizzleorm.eq)(_schema.calendarioEventos.id, id)).limit(1);
        return row ? this.map(row) : null;
    }
    async create(data) {
        const [row] = await this.db.insert(_schema.calendarioEventos).values({
            anioAcademicoId: data.anioAcademicoId,
            titulo: data.titulo,
            descripcion: data.descripcion,
            tipo: data.tipo,
            fechaInicio: data.fechaInicio,
            fechaFin: data.fechaFin,
            suspendeClases: data.suspendeClases,
            personalLabora: data.personalLabora,
            creadoPorId: data.creadoPorId
        }).returning();
        return this.map(row);
    }
    async update(id, data) {
        const [row] = await this.db.update(_schema.calendarioEventos).set({
            ...data.titulo !== undefined ? {
                titulo: data.titulo
            } : {},
            ...data.descripcion !== undefined ? {
                descripcion: data.descripcion
            } : {},
            ...data.tipo !== undefined ? {
                tipo: data.tipo
            } : {},
            ...data.fechaInicio !== undefined ? {
                fechaInicio: data.fechaInicio
            } : {},
            ...data.fechaFin !== undefined ? {
                fechaFin: data.fechaFin
            } : {},
            ...data.suspendeClases !== undefined ? {
                suspendeClases: data.suspendeClases
            } : {},
            ...data.personalLabora !== undefined ? {
                personalLabora: data.personalLabora
            } : {},
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.calendarioEventos.id, id)).returning();
        return this.map(row);
    }
    async remove(id) {
        await this.db.delete(_schema.calendarioEventos).where((0, _drizzleorm.eq)(_schema.calendarioEventos.id, id));
    }
    async eliminarSesionesPendientes(desde, hasta) {
        return this.db.transaction(async (tx)=>{
            const enRango = (0, _drizzleorm.and)((0, _drizzleorm.gte)(_schema.sesionesClase.fecha, desde), (0, _drizzleorm.lte)(_schema.sesionesClase.fecha, hasta));
            const pendientes = await tx.select({
                id: _schema.sesionesClase.id
            }).from(_schema.sesionesClase).where((0, _drizzleorm.and)(enRango, (0, _drizzleorm.eq)(_schema.sesionesClase.estado, "pendiente"), (0, _drizzleorm.isNull)(_schema.sesionesClase.firmadaInicioEn)));
            const firmadas = await tx.select({
                id: _schema.sesionesClase.id
            }).from(_schema.sesionesClase).where((0, _drizzleorm.and)(enRango, (0, _drizzleorm.or)((0, _drizzleorm.ne)(_schema.sesionesClase.estado, "pendiente"), (0, _drizzleorm.isNotNull)(_schema.sesionesClase.firmadaInicioEn))));
            if (pendientes.length > 0) {
                const ids = pendientes.map((row)=>row.id);
                await tx.update(_schema.notificaciones).set({
                    sesionClaseId: null
                }).where((0, _drizzleorm.inArray)(_schema.notificaciones.sesionClaseId, ids));
                await tx.update(_schema.materiales).set({
                    sesionClaseId: null
                }).where((0, _drizzleorm.inArray)(_schema.materiales.sesionClaseId, ids));
                await tx.update(_schema.tareas).set({
                    sesionClaseId: null
                }).where((0, _drizzleorm.inArray)(_schema.tareas.sesionClaseId, ids));
                await tx.delete(_schema.sesionesClase).where((0, _drizzleorm.inArray)(_schema.sesionesClase.id, ids));
            }
            return {
                eliminadas: pendientes.length,
                firmadas: firmadas.length
            };
        });
    }
    /** Eventos que suspenden clases y tocan el rango: una sola consulta para todo un mes. */ rangosSinClases(desde, hasta) {
        return this.db.select({
            inicio: _schema.calendarioEventos.fechaInicio,
            fin: _schema.calendarioEventos.fechaFin
        }).from(_schema.calendarioEventos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.calendarioEventos.suspendeClases, true), (0, _drizzleorm.lte)(_schema.calendarioEventos.fechaInicio, hasta), (0, _drizzleorm.gte)(_schema.calendarioEventos.fechaFin, desde)));
    }
    /** Como `rangosSinClases`, pero solo los eventos en los que el personal tampoco trabaja. */ rangosSinTrabajoPersonal(desde, hasta) {
        return this.db.select({
            inicio: _schema.calendarioEventos.fechaInicio,
            fin: _schema.calendarioEventos.fechaFin
        }).from(_schema.calendarioEventos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.calendarioEventos.suspendeClases, true), (0, _drizzleorm.eq)(_schema.calendarioEventos.personalLabora, false), (0, _drizzleorm.lte)(_schema.calendarioEventos.fechaInicio, hasta), (0, _drizzleorm.gte)(_schema.calendarioEventos.fechaFin, desde)));
    }
    async suspendeClasesEn(fecha) {
        const [row] = await this.db.select({
            id: _schema.calendarioEventos.id
        }).from(_schema.calendarioEventos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.calendarioEventos.suspendeClases, true), (0, _drizzleorm.lte)(_schema.calendarioEventos.fechaInicio, fecha), (0, _drizzleorm.gte)(_schema.calendarioEventos.fechaFin, fecha))).limit(1);
        return Boolean(row);
    }
    map(row) {
        return {
            id: row.id,
            anioAcademicoId: row.anioAcademicoId,
            titulo: row.titulo,
            descripcion: row.descripcion,
            tipo: row.tipo,
            fechaInicio: row.fechaInicio,
            fechaFin: row.fechaFin,
            suspendeClases: row.suspendeClases,
            personalLabora: row.personalLabora,
            creadoPorId: row.creadoPorId
        };
    }
    constructor(db){
        this.db = db;
    }
};
CalendarioRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CalendarioRepository);

//# sourceMappingURL=calendario.repository.js.map