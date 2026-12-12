"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AutorizacionesBimestreRepository", {
    enumerable: true,
    get: function() {
        return AutorizacionesBimestreRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../core/database");
const _schema = require("../../core/database/schema");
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
let AutorizacionesBimestreRepository = class AutorizacionesBimestreRepository {
    async bimestresCerrados() {
        return this.db.select({
            periodoId: _schema.periodosAcademicos.id,
            anio: _schema.aniosAcademicos.anio,
            nombre: _schema.periodosAcademicos.nombre,
            fechaInicio: _schema.periodosAcademicos.fechaInicio,
            fechaFin: _schema.periodosAcademicos.fechaFin
        }).from(_schema.periodosAcademicos).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.periodosAcademicos.anioAcademicoId)).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.estado, "cerrado")).orderBy((0, _drizzleorm.desc)(_schema.aniosAcademicos.anio), (0, _drizzleorm.asc)(_schema.periodosAcademicos.numero));
    }
    async historial() {
        const filas = await this.db.select({
            id: _schema.autorizacionesBimestre.id,
            periodoId: _schema.autorizacionesBimestre.periodoId,
            anio: _schema.aniosAcademicos.anio,
            bimestre: _schema.periodosAcademicos.nombre,
            motivo: _schema.autorizacionesBimestre.motivo,
            vigenteHasta: _schema.autorizacionesBimestre.vigenteHasta,
            otorgadaPor: (0, _drizzleorm.sql)`TRIM(${_schema.personas.apellidoPaterno} || ' ' || COALESCE(${_schema.personas.apellidoMaterno}, '') || ', ' || ${_schema.personas.nombres})`,
            otorgadaEn: _schema.autorizacionesBimestre.otorgadaEn,
            revocadaEn: _schema.autorizacionesBimestre.revocadaEn,
            vigente: (0, _drizzleorm.sql)`(${_schema.autorizacionesBimestre.revocadaEn} IS NULL AND ${_schema.autorizacionesBimestre.vigenteHasta} >= (now() AT TIME ZONE 'America/Lima')::date)`
        }).from(_schema.autorizacionesBimestre).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.autorizacionesBimestre.periodoId)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.periodosAcademicos.anioAcademicoId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.autorizacionesBimestre.otorgadaPorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).orderBy((0, _drizzleorm.desc)(_schema.autorizacionesBimestre.otorgadaEn)).limit(200);
        return filas;
    }
    async estadoDePeriodo(periodoId) {
        const [fila] = await this.db.select({
            estado: _schema.periodosAcademicos.estado
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId)).limit(1);
        return fila?.estado ?? null;
    }
    async estadoDeAnioDePeriodo(periodoId) {
        const [fila] = await this.db.select({
            estado: _schema.aniosAcademicos.estado
        }).from(_schema.periodosAcademicos).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.periodosAcademicos.anioAcademicoId)).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId)).limit(1);
        return fila?.estado ?? null;
    }
    async crear(datos) {
        const [fila] = await this.db.insert(_schema.autorizacionesBimestre).values(datos).returning({
            id: _schema.autorizacionesBimestre.id
        });
        return fila.id;
    }
    /** Devuelve false si no existía o ya estaba retirada o vencida. */ async revocar(id, usuarioId) {
        const filas = await this.db.update(_schema.autorizacionesBimestre).set({
            revocadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            revocadaPorId: usuarioId
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.autorizacionesBimestre.id, id), (0, _drizzleorm.isNull)(_schema.autorizacionesBimestre.revocadaEn), (0, _drizzleorm.sql)`${_schema.autorizacionesBimestre.vigenteHasta} >= (now() AT TIME ZONE 'America/Lima')::date`)).returning({
            id: _schema.autorizacionesBimestre.id
        });
        return filas.length > 0;
    }
    constructor(db){
        this.db = db;
    }
};
AutorizacionesBimestreRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AutorizacionesBimestreRepository);

//# sourceMappingURL=autorizaciones.repository.js.map