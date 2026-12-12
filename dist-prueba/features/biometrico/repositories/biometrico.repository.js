"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BiometricoRepository", {
    enumerable: true,
    get: function() {
        return BiometricoRepository;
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
const nombreCompletoSql = (0, _drizzleorm.sql)`TRIM(${_schema.personas.apellidoPaterno} || ' ' || COALESCE(${_schema.personas.apellidoMaterno}, '') || ', ' || ${_schema.personas.nombres})`;
let BiometricoRepository = class BiometricoRepository {
    async findPersonaPorCodigo(codigo) {
        const [fila] = await this.db.select({
            id: _schema.personas.id
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.codigoBiometrico, codigo), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async findPersonaBasica(personaId) {
        const [fila] = await this.db.select({
            id: _schema.personas.id,
            nombreCompleto: nombreCompletoSql,
            codigoBiometrico: _schema.personas.codigoBiometrico
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.id, personaId), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async asignarCodigo(personaId, codigo) {
        await this.db.update(_schema.personas).set({
            codigoBiometrico: codigo,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.personas.id, personaId));
    }
    async listarProgramacion() {
        const filas = await this.db.select({
            hora: _schema.biometricoProgramacion.hora,
            dias: _schema.biometricoProgramacion.dias,
            activa: _schema.biometricoProgramacion.activa,
            actualizadoEn: _schema.biometricoProgramacion.actualizadoEn
        }).from(_schema.biometricoProgramacion).orderBy((0, _drizzleorm.asc)(_schema.biometricoProgramacion.hora));
        const ultima = filas.reduce((max, f)=>max === null || f.actualizadoEn > max ? f.actualizadoEn : max, null);
        return {
            horarios: filas.map((f)=>({
                    hora: f.hora.slice(0, 5),
                    dias: f.dias,
                    activa: f.activa
                })),
            actualizadoEn: ultima
        };
    }
    /** La lista completa reemplaza a la anterior, todo o nada. */ async reemplazarProgramacion(horarios) {
        await this.db.transaction(async (tx)=>{
            await tx.delete(_schema.biometricoProgramacion);
            if (horarios.length === 0) return;
            await tx.insert(_schema.biometricoProgramacion).values(horarios.map((h)=>({
                    hora: `${h.hora}:00`,
                    dias: h.dias,
                    activa: h.activa
                })));
        });
    }
    async listarSincronizaciones() {
        return this.db.select({
            relojSerie: _schema.sincronizacionesBiometrico.relojSerie,
            ultimaMarca: _schema.sincronizacionesBiometrico.ultimaMarca,
            ultimaSincronizacion: _schema.sincronizacionesBiometrico.ultimaSincronizacion,
            equipo: _schema.sincronizacionesBiometrico.equipo
        }).from(_schema.sincronizacionesBiometrico).orderBy((0, _drizzleorm.asc)(_schema.sincronizacionesBiometrico.relojSerie));
    }
    async registrarSincronizacion(relojSerie, ultimaMarca, equipo) {
        await this.db.insert(_schema.sincronizacionesBiometrico).values({
            relojSerie,
            ultimaMarca,
            equipo: equipo ?? null
        }).onConflictDoUpdate({
            target: _schema.sincronizacionesBiometrico.relojSerie,
            set: {
                // Nunca retrocede: un lote atrasado o reenviado no puede bajar el punto de lectura.
                ultimaMarca: (0, _drizzleorm.sql)`GREATEST(${_schema.sincronizacionesBiometrico.ultimaMarca}, EXCLUDED.ultima_marca)`,
                ultimaSincronizacion: (0, _drizzleorm.sql)`now()`,
                equipo: equipo ?? null
            }
        });
    }
    constructor(db){
        this.db = db;
    }
};
BiometricoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], BiometricoRepository);

//# sourceMappingURL=biometrico.repository.js.map