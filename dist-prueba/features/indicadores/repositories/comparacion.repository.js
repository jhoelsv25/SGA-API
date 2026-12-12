"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ComparacionRepository", {
    enumerable: true,
    get: function() {
        return ComparacionRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _anioencurso = require("./anio-en-curso");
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
let ComparacionRepository = class ComparacionRepository {
    anioEnCurso() {
        return (0, _anioencurso.buscarAnioEnCurso)(this.db);
    }
    async obtenerMedicionesVigentesPorAnio(anioAcademicoId) {
        const filas = await this.db.select({
            periodoId: _schema.periodosAcademicos.id,
            periodoNombre: _schema.periodosAcademicos.nombre,
            numeroPeriodo: _schema.periodosAcademicos.numero,
            indicador: _schema.medicionesBimestreIndicadores.indicador,
            porcentaje: _schema.medicionesBimestreIndicadores.porcentaje
        }).from(_schema.medicionesBimestre).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.medicionesBimestre.periodoId, _schema.periodosAcademicos.id)).innerJoin(_schema.medicionesBimestreIndicadores, (0, _drizzleorm.eq)(_schema.medicionesBimestre.id, _schema.medicionesBimestreIndicadores.medicionId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.medicionesBimestre.vigente, true))).orderBy((0, _drizzleorm.asc)(_schema.periodosAcademicos.numero), (0, _drizzleorm.asc)(_schema.medicionesBimestreIndicadores.indicador));
        return filas.map((fila)=>({
                periodoId: fila.periodoId,
                periodoNombre: fila.periodoNombre,
                numeroPeriodo: Number(fila.numeroPeriodo),
                indicador: fila.indicador,
                porcentaje: Number(fila.porcentaje)
            }));
    }
    constructor(db){
        this.db = db;
    }
};
ComparacionRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ComparacionRepository);

//# sourceMappingURL=comparacion.repository.js.map