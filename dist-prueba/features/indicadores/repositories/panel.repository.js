"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PanelRepository", {
    enumerable: true,
    get: function() {
        return PanelRepository;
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
let PanelRepository = class PanelRepository {
    anioEnCurso() {
        return (0, _anioencurso.buscarAnioEnCurso)(this.db);
    }
    async contarEstudiantesMatriculadosActivos(anioAcademicoId) {
        const [resultado] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "culminado"
        ])));
        return resultado?.total ?? 0;
    }
    async contarEstudiantesConMarcacionIngresoHoy(fechaHoy) {
        const [resultado] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(distinct ${_schema.marcaciones.personaId})::int`
        }).from(_schema.marcaciones).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.marcaciones.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcaciones.tipo, "entrada"), (0, _drizzleorm.sql)`DATE(${_schema.marcaciones.fechaHora}) = ${fechaHoy}::date`));
        return resultado?.total ?? 0;
    }
    async contarTardanzasHoy(fechaHoy) {
        const [resultado] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.marcaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcaciones.tipo, "entrada"), (0, _drizzleorm.eq)(_schema.marcaciones.resultado, "tardanza"), (0, _drizzleorm.sql)`DATE(${_schema.marcaciones.fechaHora}) = ${fechaHoy}::date`));
        return resultado?.total ?? 0;
    }
    async contarSesionesHoyPorEstado(fechaHoy) {
        const [resultado] = await this.db.select({
            cumplidas: (0, _drizzleorm.sql)`count(case when ${_schema.sesionesClase.estado} = 'cumplida' then 1 end)::int`,
            enCurso: (0, _drizzleorm.sql)`count(case when ${_schema.sesionesClase.estado} = 'en_curso' then 1 end)::int`,
            pendientes: (0, _drizzleorm.sql)`count(case when ${_schema.sesionesClase.estado} = 'pendiente' then 1 end)::int`,
            noCumplidas: (0, _drizzleorm.sql)`count(case when ${_schema.sesionesClase.estado} = 'no_cumplida' then 1 end)::int`,
            justificadas: (0, _drizzleorm.sql)`count(case when ${_schema.sesionesClase.estado} = 'justificada' then 1 end)::int`
        }).from(_schema.sesionesClase).where((0, _drizzleorm.eq)(_schema.sesionesClase.fecha, fechaHoy));
        return {
            cumplidas: resultado?.cumplidas ?? 0,
            enCurso: resultado?.enCurso ?? 0,
            pendientes: resultado?.pendientes ?? 0,
            noCumplidas: resultado?.noCumplidas ?? 0,
            justificadas: resultado?.justificadas ?? 0
        };
    }
    async contarLibretasPendientes(anioAcademicoId, fechaHoy) {
        const [resultado] = await this.db.select({
            vencidas: (0, _drizzleorm.sql)`count(case when ${_schema.libretas.fechaLimite} < ${fechaHoy}::date then 1 end)::int`,
            porVencer: (0, _drizzleorm.sql)`count(case when ${_schema.libretas.fechaLimite} >= ${fechaHoy}::date then 1 end)::int`
        }).from(_schema.libretas).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.libretas.periodoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.libretas.estado, "pendiente")));
        return {
            vencidas: resultado?.vencidas ?? 0,
            porVencer: resultado?.porVencer ?? 0
        };
    }
    constructor(db){
        this.db = db;
    }
};
PanelRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], PanelRepository);

//# sourceMappingURL=panel.repository.js.map