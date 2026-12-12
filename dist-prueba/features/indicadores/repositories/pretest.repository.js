"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PretestRepository", {
    enumerable: true,
    get: function() {
        return PretestRepository;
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
let PretestRepository = class PretestRepository {
    async crearPretest(datos) {
        const [fila] = await this.db.insert(_schema.indicadoresPretest).values({
            indicador: datos.indicador,
            periodoDescrito: datos.periodoDescrito,
            fechaInicio: datos.fechaInicio,
            fechaFin: datos.fechaFin,
            numerador: datos.numerador,
            denominador: datos.denominador,
            porcentaje: datos.porcentaje.toFixed(2),
            fuente: datos.fuente,
            vigente: true,
            registradoPorId: datos.registradoPorId
        }).returning();
        const [usuario] = await this.db.select({
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno
        }).from(_schema.usuarios).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.usuarios.id, datos.registradoPorId));
        const registradoPorNombre = usuario ? `${usuario.nombres} ${usuario.apellidoPaterno ?? ""}`.trim() : undefined;
        return {
            id: fila.id,
            indicador: fila.indicador,
            periodoDescrito: fila.periodoDescrito,
            fechaInicio: fila.fechaInicio,
            fechaFin: fila.fechaFin,
            numerador: fila.numerador,
            denominador: fila.denominador,
            porcentaje: Number(fila.porcentaje),
            fuente: fila.fuente,
            vigente: fila.vigente,
            registradoPorId: fila.registradoPorId ?? datos.registradoPorId,
            registradoPorNombre,
            creadoEn: fila.creadoEn
        };
    }
    async invalidarPretestVigenteAnterior(indicador) {
        await this.db.update(_schema.indicadoresPretest).set({
            vigente: false
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.indicadoresPretest.indicador, indicador), (0, _drizzleorm.eq)(_schema.indicadoresPretest.vigente, true)));
    }
    async obtenerPretestVigente(indicador) {
        const [fila] = await this.db.select({
            id: _schema.indicadoresPretest.id,
            indicador: _schema.indicadoresPretest.indicador,
            periodoDescrito: _schema.indicadoresPretest.periodoDescrito,
            fechaInicio: _schema.indicadoresPretest.fechaInicio,
            fechaFin: _schema.indicadoresPretest.fechaFin,
            numerador: _schema.indicadoresPretest.numerador,
            denominador: _schema.indicadoresPretest.denominador,
            porcentaje: _schema.indicadoresPretest.porcentaje,
            fuente: _schema.indicadoresPretest.fuente,
            vigente: _schema.indicadoresPretest.vigente,
            registradoPorId: _schema.indicadoresPretest.registradoPorId,
            creadoEn: _schema.indicadoresPretest.creadoEn,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno
        }).from(_schema.indicadoresPretest).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.indicadoresPretest.registradoPorId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.indicadoresPretest.indicador, indicador), (0, _drizzleorm.eq)(_schema.indicadoresPretest.vigente, true)));
        if (!fila) {
            return null;
        }
        const registradoPorNombre = fila.nombres ? `${fila.nombres} ${fila.apellidoPaterno ?? ""}`.trim() : undefined;
        return {
            id: fila.id,
            indicador: fila.indicador,
            periodoDescrito: fila.periodoDescrito,
            fechaInicio: fila.fechaInicio,
            fechaFin: fila.fechaFin,
            numerador: fila.numerador,
            denominador: fila.denominador,
            porcentaje: Number(fila.porcentaje),
            fuente: fila.fuente,
            vigente: fila.vigente,
            registradoPorId: fila.registradoPorId ?? "",
            registradoPorNombre,
            creadoEn: fila.creadoEn
        };
    }
    async listarTodosPretests() {
        const filas = await this.db.select({
            id: _schema.indicadoresPretest.id,
            indicador: _schema.indicadoresPretest.indicador,
            periodoDescrito: _schema.indicadoresPretest.periodoDescrito,
            fechaInicio: _schema.indicadoresPretest.fechaInicio,
            fechaFin: _schema.indicadoresPretest.fechaFin,
            numerador: _schema.indicadoresPretest.numerador,
            denominador: _schema.indicadoresPretest.denominador,
            porcentaje: _schema.indicadoresPretest.porcentaje,
            fuente: _schema.indicadoresPretest.fuente,
            vigente: _schema.indicadoresPretest.vigente,
            registradoPorId: _schema.indicadoresPretest.registradoPorId,
            creadoEn: _schema.indicadoresPretest.creadoEn,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno
        }).from(_schema.indicadoresPretest).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.indicadoresPretest.registradoPorId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).orderBy((0, _drizzleorm.desc)(_schema.indicadoresPretest.creadoEn));
        return filas.map((fila)=>({
                id: fila.id,
                indicador: fila.indicador,
                periodoDescrito: fila.periodoDescrito,
                fechaInicio: fila.fechaInicio,
                fechaFin: fila.fechaFin,
                numerador: fila.numerador,
                denominador: fila.denominador,
                porcentaje: Number(fila.porcentaje),
                fuente: fila.fuente,
                vigente: fila.vigente,
                registradoPorId: fila.registradoPorId ?? "",
                registradoPorNombre: fila.nombres ? `${fila.nombres} ${fila.apellidoPaterno ?? ""}`.trim() : undefined,
                creadoEn: fila.creadoEn
            }));
    }
    constructor(db){
        this.db = db;
    }
};
PretestRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], PretestRepository);

//# sourceMappingURL=pretest.repository.js.map