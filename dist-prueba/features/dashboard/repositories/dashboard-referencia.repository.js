"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get DashboardReferenciaRepository () {
        return DashboardReferenciaRepository;
    },
    get resumirAsistencias () {
        return resumirAsistencias;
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
function resumirAsistencias(filas, porcentajePorDefecto = 100) {
    let presentes = 0;
    let tardanzas = 0;
    let faltas = 0;
    let justificadas = 0;
    for (const item of filas){
        const tot = Number(item.total);
        if (item.estado === "presente") presentes += tot;
        else if (item.estado === "tardanza") tardanzas += tot;
        else if (item.estado === "falta") faltas += tot;
        else if (item.estado === "justificada" || item.estado === "justificado") justificadas += tot;
    }
    const total = presentes + tardanzas + faltas + justificadas;
    const porcentaje = total > 0 ? Math.round((presentes + tardanzas) / total * 100) : porcentajePorDefecto;
    return {
        presentes,
        tardanzas,
        faltas,
        justificadas,
        total,
        porcentaje
    };
}
let DashboardReferenciaRepository = class DashboardReferenciaRepository {
    /** Obtiene la referencia del año y período académico activo o solicitado. */ async obtenerPeriodoReferencia(anioAcademicoId, periodoId) {
        let anioRow;
        if (anioAcademicoId) {
            const [encontrado] = await this.db.select().from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, anioAcademicoId)).limit(1);
            anioRow = encontrado;
        }
        if (!anioRow) {
            const [enCurso] = await this.db.select().from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "en_curso")).limit(1);
            anioRow = enCurso;
        }
        if (!anioRow) {
            const [masReciente] = await this.db.select().from(_schema.aniosAcademicos).orderBy((0, _drizzleorm.desc)(_schema.aniosAcademicos.anio)).limit(1);
            anioRow = masReciente;
        }
        if (!anioRow) return null;
        let periodoRow;
        if (periodoId) {
            const [p] = await this.db.select().from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId), (0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioRow.id))).limit(1);
            periodoRow = p;
        }
        if (!periodoRow) {
            const [pEnCurso] = await this.db.select().from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioRow.id), (0, _drizzleorm.eq)(_schema.periodosAcademicos.estado, "en_curso"))).limit(1);
            periodoRow = pEnCurso;
        }
        return {
            anioId: anioRow.id,
            anio: anioRow.anio,
            fechaInicioAnio: anioRow.fechaInicio,
            fechaFinAnio: anioRow.fechaFin,
            periodoId: periodoRow ? periodoRow.id : null,
            periodoNombre: periodoRow ? periodoRow.nombre : null,
            fechaInicioPeriodo: periodoRow ? periodoRow.fechaInicio : null,
            fechaFinPeriodo: periodoRow ? periodoRow.fechaFin : null
        };
    }
    constructor(db){
        this.db = db;
    }
};
DashboardReferenciaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], DashboardReferenciaRepository);

//# sourceMappingURL=dashboard-referencia.repository.js.map