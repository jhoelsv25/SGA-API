"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SeguimientoReportesRepository", {
    enumerable: true,
    get: function() {
        return SeguimientoReportesRepository;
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
const nombreDocente = (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}, ${_schema.personas.nombres})`;
/** Duración planificada de la sesión en minutos (la del bloque doble si existe, si no la del horario). */ const duracion = (0, _drizzleorm.sql)`COALESCE((EXTRACT(epoch FROM (COALESCE(${_schema.sesionesClase.horaFinPlan}, ${_schema.horarios.horaFin}) - COALESCE(${_schema.sesionesClase.horaInicioPlan}, ${_schema.horarios.horaInicio}))) / 60)::int, 0)`;
let SeguimientoReportesRepository = class SeguimientoReportesRepository {
    /** Una fila por docente con sus sesiones del rango, sin requerir consolidado. */ async informeMensual(desde, hasta, toleranciaMinutos) {
        const filas = await this.db.select({
            docenteId: _schema.docentes.id,
            docenteNombre: nombreDocente,
            docenteDni: _schema.personas.numeroDocumento,
            jornadaHoras: _schema.docentes.jornadaHoras,
            sesiones: (0, _drizzleorm.sql)`count(*)::int`,
            minutosProgramados: (0, _drizzleorm.sql)`COALESCE(sum(${duracion}), 0)::int`,
            minutosDictados: (0, _drizzleorm.sql)`COALESCE(sum(CASE ${_schema.sesionesClase.estado}
          WHEN 'cumplida' THEN ${duracion}
          WHEN 'parcial' THEN GREATEST(0, ${duracion} - ${_schema.sesionesClase.minutosPerdidos})
          ELSE 0 END), 0)::int`,
            justificadas: (0, _drizzleorm.sql)`count(*) FILTER (WHERE ${_schema.sesionesClase.estado} = 'justificada')::int`,
            injustificadas: (0, _drizzleorm.sql)`count(*) FILTER (WHERE ${_schema.sesionesClase.estado} = 'no_cumplida')::int`,
            tardanzas: (0, _drizzleorm.sql)`count(*) FILTER (WHERE ${_schema.sesionesClase.minutosRetraso} > ${toleranciaMinutos})::int`,
            minutosPerdidosFirma: (0, _drizzleorm.sql)`COALESCE(sum(${_schema.sesionesClase.minutosPerdidos}) FILTER (WHERE ${_schema.sesionesClase.estado} IN ('cumplida','parcial','no_cumplida')), 0)::int`
        }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.gte)(_schema.sesionesClase.fecha, desde), (0, _drizzleorm.lte)(_schema.sesionesClase.fecha, hasta))).groupBy(_schema.docentes.id, _schema.personas.id).orderBy(nombreDocente);
        const fuera = await this.db.select({
            docenteId: _schema.sesionesClase.docenteId,
            minutos: (0, _drizzleorm.sql)`COALESCE(sum(${_schema.ausenciasSesion.minutos}), 0)::int`
        }).from(_schema.ausenciasSesion).innerJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.sesionesClase.id, _schema.ausenciasSesion.sesionClaseId)).where((0, _drizzleorm.and)((0, _drizzleorm.gte)(_schema.sesionesClase.fecha, desde), (0, _drizzleorm.lte)(_schema.sesionesClase.fecha, hasta), (0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true), (0, _drizzleorm.eq)(_schema.ausenciasSesion.anulada, false))).groupBy(_schema.sesionesClase.docenteId);
        const porDocente = new Map(fuera.map((f)=>[
                f.docenteId,
                f.minutos
            ]));
        return filas.map((f)=>({
                ...f,
                minutosFueraAula: porDocente.get(f.docenteId) ?? 0
            }));
    }
    /** Los seis tipos de pendiente, antes de calcular los días de atraso. */ async pendientes(filtros, hoy, plazoDescargoDias, diasParaDecidir) {
        const { periodoId, docenteId } = filtros;
        const porPeriodo = (col)=>periodoId ? col : undefined;
        const periodoDeSesion = (0, _drizzleorm.and)((0, _drizzleorm.gte)(_schema.sesionesClase.fecha, _schema.periodosAcademicos.fechaInicio), (0, _drizzleorm.lte)(_schema.sesionesClase.fecha, _schema.periodosAcademicos.fechaFin));
        const justificaciones = await this.db.select({
            docenteId: _schema.sesionesClase.docenteId,
            docenteNombre: nombreDocente,
            periodoId: _schema.periodosAcademicos.id,
            periodoNombre: _schema.periodosAcademicos.nombre,
            origen: (0, _drizzleorm.sql)`COALESCE(${_schema.sesionesClase.justificacionSolicitadaEn}::date, ${_schema.sesionesClase.fecha})::text`,
            referenciaId: _schema.sesionesClase.id
        }).from(_schema.sesionesClase).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).leftJoin(_schema.periodosAcademicos, periodoDeSesion).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.justificacionEstado, "solicitada"), docenteId ? (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId) : undefined, porPeriodo((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId))));
        const descargos = await this.db.select({
            docenteId: _schema.sesionesClase.docenteId,
            docenteNombre: nombreDocente,
            periodoId: _schema.periodosAcademicos.id,
            periodoNombre: _schema.periodosAcademicos.nombre,
            origen: (0, _drizzleorm.sql)`${_schema.ausenciasSesion.registradoEn}::date::text`,
            vence: (0, _drizzleorm.sql)`(${_schema.ausenciasSesion.registradoEn}::date + ${plazoDescargoDias}::int)::text`,
            referenciaId: _schema.ausenciasSesion.id
        }).from(_schema.ausenciasSesion).innerJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.sesionesClase.id, _schema.ausenciasSesion.sesionClaseId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).leftJoin(_schema.periodosAcademicos, periodoDeSesion).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true), (0, _drizzleorm.eq)(_schema.ausenciasSesion.anulada, false), (0, _drizzleorm.sql)`${_schema.ausenciasSesion.descargo} IS NULL`, (0, _drizzleorm.sql)`(${_schema.ausenciasSesion.registradoEn}::date + ${plazoDescargoDias}::int) < ${hoy}::date`, docenteId ? (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId) : undefined, porPeriodo((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId))));
        const sinGenerar = await this.db.selectDistinct({
            docenteId: _schema.docentes.id,
            docenteNombre: nombreDocente,
            periodoId: _schema.periodosAcademicos.id,
            periodoNombre: _schema.periodosAcademicos.nombre,
            origen: (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaFin}::text`
        }).from(_schema.sesionesClase).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.periodosAcademicos, periodoDeSesion).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.estado, "cerrado"), (0, _drizzleorm.sql)`NOT EXISTS (
            SELECT 1 FROM ${_schema.consolidadosDocente} c
            WHERE c.docente_id = ${_schema.docentes.id}
              AND c.periodo_id = ${_schema.periodosAcademicos.id}
              AND c.vigente = true)`, docenteId ? (0, _drizzleorm.eq)(_schema.docentes.id, docenteId) : undefined, porPeriodo((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId))));
        const sinDecision = await this.db.select({
            docenteId: _schema.consolidadosDocente.docenteId,
            docenteNombre: nombreDocente,
            periodoId: _schema.periodosAcademicos.id,
            periodoNombre: _schema.periodosAcademicos.nombre,
            origen: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.generadoEn}::date::text`,
            vence: (0, _drizzleorm.sql)`(${_schema.consolidadosDocente.generadoEn}::date + ${diasParaDecidir}::int)::text`,
            referenciaId: _schema.consolidadosDocente.id
        }).from(_schema.consolidadosDocente).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.consolidadosDocente.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.consolidadosDocente.periodoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.consolidadosDocente.vigente, true), (0, _drizzleorm.sql)`${_schema.consolidadosDocente.decisionRegistradaEn} IS NULL`, (0, _drizzleorm.sql)`(${_schema.consolidadosDocente.generadoEn}::date + ${diasParaDecidir}::int) < ${hoy}::date`, docenteId ? (0, _drizzleorm.eq)(_schema.consolidadosDocente.docenteId, docenteId) : undefined, porPeriodo((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId))));
        const solicitudes = await this.db.select({
            docenteId: _schema.solicitudesRevisionConsolidado.docenteId,
            docenteNombre: nombreDocente,
            periodoId: _schema.periodosAcademicos.id,
            periodoNombre: _schema.periodosAcademicos.nombre,
            origen: (0, _drizzleorm.sql)`${_schema.solicitudesRevisionConsolidado.solicitadoEn}::date::text`,
            referenciaId: _schema.solicitudesRevisionConsolidado.id
        }).from(_schema.solicitudesRevisionConsolidado).innerJoin(_schema.consolidadosDocente, (0, _drizzleorm.eq)(_schema.consolidadosDocente.id, _schema.solicitudesRevisionConsolidado.consolidadoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.solicitudesRevisionConsolidado.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.consolidadosDocente.periodoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.estado, "solicitada"), docenteId ? (0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.docenteId, docenteId) : undefined, porPeriodo((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId))));
        const compromisos = await this.db.select({
            docenteId: _schema.compromisosConsolidado.docenteId,
            docenteNombre: nombreDocente,
            periodoId: _schema.periodosAcademicos.id,
            periodoNombre: _schema.periodosAcademicos.nombre,
            origen: (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.fechaRevision}::text`,
            referenciaId: _schema.compromisosConsolidado.compromisoId
        }).from(_schema.compromisosConsolidado).innerJoin(_schema.consolidadosDocente, (0, _drizzleorm.eq)(_schema.consolidadosDocente.id, _schema.compromisosConsolidado.consolidadoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.compromisosConsolidado.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.consolidadosDocente.periodoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.compromisosConsolidado.vigente, true), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.anulado, false), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.estado, "pendiente"), (0, _drizzleorm.sql)`${_schema.compromisosConsolidado.fechaRevision} < ${hoy}::date`, docenteId ? (0, _drizzleorm.eq)(_schema.compromisosConsolidado.docenteId, docenteId) : undefined, porPeriodo((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId))));
        return [
            ...justificaciones.map((f)=>({
                    ...f,
                    tipo: "justificacion_sin_resolver",
                    vence: f.origen,
                    referenciaId: f.referenciaId
                })),
            ...descargos.map((f)=>({
                    ...f,
                    tipo: "descargo_vencido"
                })),
            ...sinGenerar.map((f)=>({
                    ...f,
                    tipo: "consolidado_sin_generar",
                    vence: f.origen,
                    referenciaId: f.docenteId
                })),
            ...sinDecision.map((f)=>({
                    ...f,
                    tipo: "consolidado_sin_decision"
                })),
            ...solicitudes.map((f)=>({
                    ...f,
                    tipo: "solicitud_revision_abierta",
                    vence: f.origen
                })),
            ...compromisos.map((f)=>({
                    ...f,
                    tipo: "compromiso_vencido",
                    vence: f.origen
                }))
        ];
    }
    constructor(db){
        this.db = db;
    }
};
SeguimientoReportesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SeguimientoReportesRepository);

//# sourceMappingURL=seguimiento-reportes.repository.js.map