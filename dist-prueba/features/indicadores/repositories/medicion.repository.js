"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MedicionRepository", {
    enumerable: true,
    get: function() {
        return MedicionRepository;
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
let MedicionRepository = class MedicionRepository {
    async obtenerPeriodoPorId(periodoId) {
        const [periodo] = await this.db.select({
            id: _schema.periodosAcademicos.id,
            nombre: _schema.periodosAcademicos.nombre,
            estado: _schema.periodosAcademicos.estado,
            fechaInicio: _schema.periodosAcademicos.fechaInicio,
            fechaFin: _schema.periodosAcademicos.fechaFin
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId)).limit(1);
        return periodo ?? null;
    }
    async obtenerMedicionVigentePorPeriodo(periodoOId) {
        const [fila] = await this.db.select({
            id: _schema.medicionesBimestre.id,
            periodoId: _schema.medicionesBimestre.periodoId,
            periodoNombre: _schema.periodosAcademicos.nombre,
            version: _schema.medicionesBimestre.version,
            vigente: _schema.medicionesBimestre.vigente,
            motivoCambio: _schema.medicionesBimestre.motivoCambio,
            cerradaPorId: _schema.medicionesBimestre.cerradaPorId,
            cerradaEn: _schema.medicionesBimestre.cerradaEn,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno
        }).from(_schema.medicionesBimestre).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.medicionesBimestre.periodoId)).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.medicionesBimestre.cerradaPorId)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.medicionesBimestre.periodoId, periodoOId), (0, _drizzleorm.eq)(_schema.medicionesBimestre.id, periodoOId)), (0, _drizzleorm.eq)(_schema.medicionesBimestre.vigente, true))).limit(1);
        if (!fila) {
            return null;
        }
        const indicadores = await this.db.select({
            indicador: _schema.medicionesBimestreIndicadores.indicador,
            numerador: _schema.medicionesBimestreIndicadores.numerador,
            denominador: _schema.medicionesBimestreIndicadores.denominador,
            porcentaje: _schema.medicionesBimestreIndicadores.porcentaje,
            desglose: _schema.medicionesBimestreIndicadores.desglose
        }).from(_schema.medicionesBimestreIndicadores).where((0, _drizzleorm.eq)(_schema.medicionesBimestreIndicadores.medicionId, fila.id));
        const cerradaPorNombre = fila.nombres ? `${fila.nombres} ${fila.apellidoPaterno ?? ""} ${fila.apellidoMaterno ?? ""}`.trim() : undefined;
        return {
            id: fila.id,
            periodoId: fila.periodoId,
            periodoNombre: fila.periodoNombre,
            version: fila.version,
            vigente: fila.vigente,
            motivoCambio: fila.motivoCambio,
            cerradaPorId: fila.cerradaPorId ?? "",
            cerradaPorNombre,
            cerradaEn: typeof fila.cerradaEn === "string" ? fila.cerradaEn : new Date(fila.cerradaEn).toISOString(),
            indicadores: indicadores.map((ind)=>({
                    indicador: ind.indicador,
                    numerador: ind.numerador,
                    denominador: ind.denominador,
                    porcentaje: Number(ind.porcentaje),
                    desglose: ind.desglose
                }))
        };
    }
    async obtenerHistorialPorPeriodo(periodoId) {
        const filas = await this.db.select({
            id: _schema.medicionesBimestre.id,
            periodoId: _schema.medicionesBimestre.periodoId,
            periodoNombre: _schema.periodosAcademicos.nombre,
            version: _schema.medicionesBimestre.version,
            vigente: _schema.medicionesBimestre.vigente,
            motivoCambio: _schema.medicionesBimestre.motivoCambio,
            cerradaPorId: _schema.medicionesBimestre.cerradaPorId,
            cerradaEn: _schema.medicionesBimestre.cerradaEn,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno
        }).from(_schema.medicionesBimestre).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.medicionesBimestre.periodoId)).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.medicionesBimestre.cerradaPorId)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).where((0, _drizzleorm.eq)(_schema.medicionesBimestre.periodoId, periodoId)).orderBy((0, _drizzleorm.asc)(_schema.medicionesBimestre.version));
        if (filas.length === 0) {
            return [];
        }
        const resultado = [];
        for (const fila of filas){
            const indicadores = await this.db.select({
                indicador: _schema.medicionesBimestreIndicadores.indicador,
                numerador: _schema.medicionesBimestreIndicadores.numerador,
                denominador: _schema.medicionesBimestreIndicadores.denominador,
                porcentaje: _schema.medicionesBimestreIndicadores.porcentaje,
                desglose: _schema.medicionesBimestreIndicadores.desglose
            }).from(_schema.medicionesBimestreIndicadores).where((0, _drizzleorm.eq)(_schema.medicionesBimestreIndicadores.medicionId, fila.id));
            const cerradaPorNombre = fila.nombres ? `${fila.nombres} ${fila.apellidoPaterno ?? ""} ${fila.apellidoMaterno ?? ""}`.trim() : undefined;
            resultado.push({
                id: fila.id,
                periodoId: fila.periodoId,
                periodoNombre: fila.periodoNombre,
                version: fila.version,
                vigente: fila.vigente,
                motivoCambio: fila.motivoCambio,
                cerradaPorId: fila.cerradaPorId ?? "",
                cerradaPorNombre,
                cerradaEn: typeof fila.cerradaEn === "string" ? fila.cerradaEn : new Date(fila.cerradaEn).toISOString(),
                indicadores: indicadores.map((ind)=>({
                        indicador: ind.indicador,
                        numerador: ind.numerador,
                        denominador: ind.denominador,
                        porcentaje: Number(ind.porcentaje),
                        desglose: ind.desglose
                    }))
            });
        }
        return resultado;
    }
    async guardarMedicionCongelada(datos) {
        return await this.db.transaction(async (tx)=>{
            const [insertada] = await tx.insert(_schema.medicionesBimestre).values({
                periodoId: datos.periodoId,
                version: datos.version,
                vigente: true,
                motivoCambio: datos.motivoCambio ?? null,
                cerradaPorId: datos.cerradaPorId
            }).returning();
            if (datos.indicadores.length > 0) {
                await tx.insert(_schema.medicionesBimestreIndicadores).values(datos.indicadores.map((ind)=>({
                        medicionId: insertada.id,
                        indicador: ind.indicador,
                        numerador: ind.numerador,
                        denominador: ind.denominador,
                        porcentaje: ind.porcentaje.toFixed(2),
                        desglose: ind.desglose
                    })));
            }
            const [periodo] = await tx.select({
                nombre: _schema.periodosAcademicos.nombre
            }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, datos.periodoId)).limit(1);
            return {
                id: insertada.id,
                periodoId: insertada.periodoId,
                periodoNombre: periodo?.nombre ?? "",
                version: insertada.version,
                vigente: insertada.vigente,
                motivoCambio: insertada.motivoCambio,
                cerradaPorId: insertada.cerradaPorId ?? "",
                cerradaEn: typeof insertada.cerradaEn === "string" ? insertada.cerradaEn : new Date(insertada.cerradaEn).toISOString(),
                indicadores: datos.indicadores
            };
        });
    }
    async invalidarVersionVigente(periodoId) {
        await this.db.update(_schema.medicionesBimestre).set({
            vigente: false
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.medicionesBimestre.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.medicionesBimestre.vigente, true)));
    }
    constructor(db){
        this.db = db;
    }
};
MedicionRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], MedicionRepository);

//# sourceMappingURL=medicion.repository.js.map