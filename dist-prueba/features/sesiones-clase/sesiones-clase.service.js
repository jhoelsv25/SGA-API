"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesClaseService", {
    enumerable: true,
    get: function() {
        return SesionesClaseService;
    }
});
const _catalogosservice = require("../catalogos/catalogos.service");
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _bullmq1 = require("bullmq");
const _auditservice = require("../../common/services/audit.service");
const _cacheservice = require("../../core/cache/cache.service");
const _iaservice = require("../../core/ia/ia.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _aniosservice = require("../anio-escolar/anios.service");
const _aulavirtualservice = require("../aula-virtual/aula-virtual.service");
const _calendarioservice = require("../calendario/calendario.service");
const _consolidadodocenteservice = require("../consolidado-docente/services/consolidado-docente.service");
const _equiposservice = require("../equipos/equipos.service");
const _marcacionesservice = require("../marcaciones/services/marcaciones.service");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
const _planificacionsesionesservice = require("../planificacion-sesiones/services/planificacion-sesiones.service");
const _variablessistemaservice = require("../variables-sistema/variables-sistema.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _services = require("./services");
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
let SesionesClaseService = class SesionesClaseService {
    async onModuleInit() {
        if (!this.cola) return;
        try {
            await this.cola.upsertJobScheduler(_constants.JOB_GENERAR_SESIONES, {
                pattern: _constants.CRON_GENERAR_SESIONES,
                tz: "America/Lima"
            }, {
                name: _constants.JOB_GENERAR_SESIONES,
                data: {}
            });
            await this.cola.upsertJobScheduler(_constants.JOB_AVISAR_JUSTIFICACIONES_VENCIDAS, {
                pattern: _constants.CRON_AVISAR_JUSTIFICACIONES_VENCIDAS,
                tz: "America/Lima"
            }, {
                name: _constants.JOB_AVISAR_JUSTIFICACIONES_VENCIDAS,
                data: {}
            });
            await this.cola.upsertJobScheduler(_constants.JOB_EVALUAR_ALERTAS, {
                pattern: _constants.CRON_EVALUAR_ALERTAS,
                tz: "America/Lima"
            }, {
                name: _constants.JOB_EVALUAR_ALERTAS,
                data: {}
            });
            for (const { id, pattern } of _constants.CRONS_CERRAR_SESIONES_VENCIDAS){
                await this.cola.upsertJobScheduler(id, {
                    pattern,
                    tz: "America/Lima"
                }, {
                    name: _constants.JOB_CERRAR_SESIONES_VENCIDAS,
                    data: {}
                });
            }
            await this.cola.upsertJobScheduler(_constants.JOB_CERRAR_SESIONES, {
                pattern: _constants.CRON_CERRAR_SESIONES,
                tz: "America/Lima"
            }, {
                name: _constants.JOB_CERRAR_SESIONES,
                data: {}
            });
        } catch (error) {
            this.logger.warn(`No se pudieron programar las sesiones: ${error.message}`);
        }
    }
    generarDelDia(...args) {
        return this.subs.cicloSvc.generarDelDia(...args);
    }
    cerrarDelDia(...args) {
        return this.subs.cicloSvc.cerrarDelDia(...args);
    }
    cerrarVencidas(...args) {
        return this.subs.cicloSvc.cerrarVencidas(...args);
    }
    sesionesEnKiosko(...args) {
        return this.subs.firmasSvc.sesionesEnKiosko(...args);
    }
    firmarIngreso(...args) {
        return this.subs.firmasSvc.firmarIngreso(...args);
    }
    firmarSalida(...args) {
        return this.subs.firmasSvc.firmarSalida(...args);
    }
    panelDeHoy() {
        return this.subs.panelSvc.panelDeHoy();
    }
    panelDeRango(...args) {
        return this.subs.panelSvc.panelDeRango(...args);
    }
    evaluarAlertas() {
        return this.subs.panelSvc.evaluarAlertas();
    }
    avisarSolicitudesVencidas() {
        return this.subs.justificacionesSvc.avisarSolicitudesVencidas();
    }
    asignarReemplazo(...args) {
        return this.subs.panelSvc.asignarReemplazo(...args);
    }
    justificacionesSolicitadas(...args) {
        return this.subs.justificacionesSvc.justificacionesSolicitadas(...args);
    }
    detalleSolicitud(...args) {
        return this.subs.justificacionesSvc.detalleSolicitud(...args);
    }
    historialJustificaciones(...args) {
        return this.subs.justificacionesSvc.historialJustificaciones(...args);
    }
    motivosJustificacion() {
        return this.subs.justificacionesSvc.motivosJustificacion();
    }
    aprobarJustificacion(...args) {
        return this.subs.justificacionesSvc.aprobarJustificacion(...args);
    }
    rechazarJustificacion(...args) {
        return this.subs.justificacionesSvc.rechazarJustificacion(...args);
    }
    miJornadaHoy(...args) {
        return this.subs.firmasSvc.miJornadaHoy(...args);
    }
    firmarIngresoWeb(...args) {
        return this.subs.firmasSvc.firmarIngresoWeb(...args);
    }
    contingenciaDisponible(...args) {
        return this.subs.firmasSvc.contingenciaDisponible(...args);
    }
    sesionesSinSalida() {
        return this.subs.firmasSvc.sesionesSinSalida();
    }
    registrarSalidaReal(...args) {
        return this.subs.firmasSvc.registrarSalidaReal(...args);
    }
    firmarPorContingencia(...args) {
        return this.subs.firmasSvc.firmarPorContingencia(...args);
    }
    sugerirTema(...args) {
        return this.subs.iaSvc.sugerirTema(...args);
    }
    firmarSalidaWeb(...args) {
        return this.subs.firmasSvc.firmarSalidaWeb(...args);
    }
    misSesiones(...args) {
        return this.subs.firmasSvc.misSesiones(...args);
    }
    edicionTemaDisponible(...args) {
        return this.subs.firmasSvc.edicionTemaDisponible(...args);
    }
    corregirTema(...args) {
        return this.subs.firmasSvc.corregirTema(...args);
    }
    solicitarJustificacion(...args) {
        return this.subs.justificacionesSvc.solicitarJustificacion(...args);
    }
    constructor(repository, equiposService, marcacionesService, aniosService, calendarioService, auditService, catalogos, consolidadoService, cola, notificacionesService, variablesService, aulaVirtualService, iaService, cacheService, planificacionesService, cicloSvc, iaSvc, firmasSvc, panelSvc, justificacionesSvc){
        this.cola = cola;
        this.logger = new _common.Logger(SesionesClaseService.name);
        this.subs = (0, _services.inicializarSubServiciosSesiones)({
            repository,
            equiposService,
            marcacionesService,
            aniosService,
            calendarioService,
            auditService,
            catalogos,
            consolidadoService,
            notificacionesService,
            variablesService,
            aulaVirtualService,
            iaService,
            cacheService,
            planificacionesService
        }, {
            cicloSvc,
            iaSvc,
            firmasSvc,
            panelSvc,
            justificacionesSvc
        });
    }
};
SesionesClaseService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(7, (0, _common.Optional)()),
    _ts_param(8, (0, _common.Optional)()),
    _ts_param(8, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.SESIONES_CLASE)),
    _ts_param(9, (0, _common.Optional)()),
    _ts_param(10, (0, _common.Optional)()),
    _ts_param(11, (0, _common.Optional)()),
    _ts_param(12, (0, _common.Optional)()),
    _ts_param(13, (0, _common.Optional)()),
    _ts_param(14, (0, _common.Optional)()),
    _ts_param(15, (0, _common.Optional)()),
    _ts_param(16, (0, _common.Optional)()),
    _ts_param(17, (0, _common.Optional)()),
    _ts_param(18, (0, _common.Optional)()),
    _ts_param(19, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _equiposservice.EquiposService === "undefined" ? Object : _equiposservice.EquiposService,
        typeof _marcacionesservice.MarcacionesService === "undefined" ? Object : _marcacionesservice.MarcacionesService,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _calendarioservice.CalendarioService === "undefined" ? Object : _calendarioservice.CalendarioService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService,
        typeof _consolidadodocenteservice.ConsolidadoDocenteService === "undefined" ? Object : _consolidadodocenteservice.ConsolidadoDocenteService,
        typeof _bullmq1.Queue === "undefined" ? Object : _bullmq1.Queue,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _aulavirtualservice.AulaVirtualService === "undefined" ? Object : _aulavirtualservice.AulaVirtualService,
        typeof _iaservice.IaService === "undefined" ? Object : _iaservice.IaService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService,
        typeof _planificacionsesionesservice.PlanificacionSesionesService === "undefined" ? Object : _planificacionsesionesservice.PlanificacionSesionesService,
        typeof _services.SesionesCicloService === "undefined" ? Object : _services.SesionesCicloService,
        typeof _services.SesionesIaService === "undefined" ? Object : _services.SesionesIaService,
        typeof _services.SesionesFirmasService === "undefined" ? Object : _services.SesionesFirmasService,
        typeof _services.SesionesPanelService === "undefined" ? Object : _services.SesionesPanelService,
        typeof _services.SesionesJustificacionesService === "undefined" ? Object : _services.SesionesJustificacionesService
    ])
], SesionesClaseService);

//# sourceMappingURL=sesiones-clase.service.js.map