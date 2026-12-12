"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaVirtualService", {
    enumerable: true,
    get: function() {
        return AulaVirtualService;
    }
});
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _bullmq1 = require("bullmq");
const _queuesconstants = require("../../core/queues/queues.constants");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _aniosservice = require("../anio-escolar/anios.service");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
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
let AulaVirtualService = class AulaVirtualService {
    async onModuleInit() {
        if (!this.cola) return;
        try {
            await this.cola.upsertJobScheduler(_constants.JOB_RECORDATORIO_TAREAS, {
                pattern: _constants.CRON_RECORDATORIO_TAREAS,
                tz: "America/Lima"
            }, {
                name: _constants.JOB_RECORDATORIO_TAREAS,
                data: {}
            });
        } catch (error) {
            this.logger.warn(`No se pudo programar el verificador de recordatorios de tareas: ${error.message}`);
        }
    }
    procesarRecordatoriosYVencimientos() {
        return this.subs.recordatoriosSvc.procesarRecordatoriosYVencimientos();
    }
    misCursos(...args) {
        return this.subs.unidadesSvc.misCursos(...args);
    }
    obtenerAula(...args) {
        return this.subs.unidadesSvc.obtenerAula(...args);
    }
    crearUnidad(...args) {
        return this.subs.unidadesSvc.crearUnidad(...args);
    }
    actualizarUnidad(...args) {
        return this.subs.unidadesSvc.actualizarUnidad(...args);
    }
    planificarMaterial(...args) {
        return this.subs.materialesSvc.planificarMaterial(...args);
    }
    actualizarMaterial(...args) {
        return this.subs.materialesSvc.actualizarMaterial(...args);
    }
    publicarPlanificado(...args) {
        return this.subs.materialesSvc.publicarPlanificado(...args);
    }
    publicarExtra(...args) {
        return this.subs.materialesSvc.publicarExtra(...args);
    }
    reemplazarMaterial(...args) {
        return this.subs.materialesSvc.reemplazarMaterial(...args);
    }
    retirarMaterial(...args) {
        return this.subs.materialesSvc.retirarMaterial(...args);
    }
    solicitarCambioFecha(...args) {
        return this.subs.solicitudesSvc.solicitarCambioFecha(...args);
    }
    listarSolicitudes(...args) {
        return this.subs.solicitudesSvc.listarSolicitudes(...args);
    }
    aprobarSolicitud(...args) {
        return this.subs.solicitudesSvc.aprobarSolicitud(...args);
    }
    rechazarSolicitud(...args) {
        return this.subs.solicitudesSvc.rechazarSolicitud(...args);
    }
    seguimiento(...args) {
        return this.subs.solicitudesSvc.seguimiento(...args);
    }
    crearTarea(...args) {
        return this.subs.tareasSvc.crearTarea(...args);
    }
    publicarTarea(...args) {
        return this.subs.tareasSvc.publicarTarea(...args);
    }
    actualizarTarea(...args) {
        return this.subs.tareasSvc.actualizarTarea(...args);
    }
    cerrarTarea(...args) {
        return this.subs.tareasSvc.cerrarTarea(...args);
    }
    eliminarTarea(...args) {
        return this.subs.tareasSvc.eliminarTarea(...args);
    }
    listarTareas(...args) {
        return this.subs.tareasSvc.listarTareas(...args);
    }
    obtenerDetalleTarea(...args) {
        return this.subs.tareasSvc.obtenerDetalleTarea(...args);
    }
    iniciarIntentoExamen(...args) {
        return this.subs.entregasSvc.iniciarIntentoExamen(...args);
    }
    guardarProgresoIntento(...args) {
        return this.subs.entregasSvc.guardarProgresoIntento(...args);
    }
    entregarTarea(...args) {
        return this.subs.entregasSvc.entregarTarea(...args);
    }
    listarEntregasDeTarea(...args) {
        return this.subs.entregasSvc.listarEntregasDeTarea(...args);
    }
    calificarEntrega(...args) {
        return this.subs.entregasSvc.calificarEntrega(...args);
    }
    calificarDirecto(...args) {
        return this.subs.entregasSvc.calificarDirecto(...args);
    }
    obtenerLibroNotas(...args) {
        return this.subs.calificacionesSvc.obtenerLibroNotas(...args);
    }
    exportarExcelLibroNotas(...args) {
        return this.subs.calificacionesSvc.exportarExcelLibroNotas(...args);
    }
    obtenerNotasEstudiante(...args) {
        return this.subs.calificacionesSvc.obtenerNotasEstudiante(...args);
    }
    listarHijosDelApoderado(...args) {
        return this.subs.calificacionesSvc.listarHijosDelApoderado(...args);
    }
    listarPublicacionesMuro(...args) {
        return this.subs.interaccionSvc.listarPublicacionesMuro(...args);
    }
    crearPublicacion(...args) {
        return this.subs.interaccionSvc.crearPublicacion(...args);
    }
    editarPublicacion(...args) {
        return this.subs.interaccionSvc.editarPublicacion(...args);
    }
    fijarPublicacion(...args) {
        return this.subs.interaccionSvc.fijarPublicacion(...args);
    }
    listarComentarios(...args) {
        return this.subs.interaccionSvc.listarComentarios(...args);
    }
    crearComentario(...args) {
        return this.subs.interaccionSvc.crearComentario(...args);
    }
    editarComentario(...args) {
        return this.subs.interaccionSvc.editarComentario(...args);
    }
    listarMensajesChat(...args) {
        return this.subs.interaccionSvc.listarMensajesChat(...args);
    }
    enviarMensajeChat(...args) {
        return this.subs.interaccionSvc.enviarMensajeChat(...args);
    }
    obtenerMensajesNoLeidosChat(...args) {
        return this.subs.interaccionSvc.obtenerMensajesNoLeidosChat(...args);
    }
    marcarChatLeido(...args) {
        return this.subs.interaccionSvc.marcarChatLeido(...args);
    }
    ocultarContenido(...args) {
        return this.subs.interaccionSvc.ocultarContenido(...args);
    }
    restaurarContenido(...args) {
        return this.subs.interaccionSvc.restaurarContenido(...args);
    }
    listarHistorialModeracion(...args) {
        return this.subs.interaccionSvc.listarHistorialModeracion(...args);
    }
    registrarActividad(...args) {
        return this.subs.actividadSvc.registrarActividad(...args);
    }
    obtenerActividadMaterial(...args) {
        return this.subs.actividadSvc.obtenerActividadMaterial(...args);
    }
    obtenerActividadTarea(...args) {
        return this.subs.actividadSvc.obtenerActividadTarea(...args);
    }
    constructor(repository, aniosService, anioLectivoCls, notificaciones, auditService, cola, unidadesSvc, materialesSvc, solicitudesSvc, tareasSvc, entregasSvc, calificacionesSvc, recordatoriosSvc, interaccionSvc, actividadSvc){
        this.cola = cola;
        this.logger = new _common.Logger(AulaVirtualService.name);
        this.subs = (0, _services.inicializarSubServiciosAula)(repository, aniosService, anioLectivoCls, notificaciones, auditService, {
            unidadesSvc,
            materialesSvc,
            solicitudesSvc,
            tareasSvc,
            entregasSvc,
            calificacionesSvc,
            recordatoriosSvc,
            interaccionSvc,
            actividadSvc
        });
    }
};
AulaVirtualService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(5, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.AULA_VIRTUAL)),
    _ts_param(6, (0, _common.Optional)()),
    _ts_param(7, (0, _common.Optional)()),
    _ts_param(8, (0, _common.Optional)()),
    _ts_param(9, (0, _common.Optional)()),
    _ts_param(10, (0, _common.Optional)()),
    _ts_param(11, (0, _common.Optional)()),
    _ts_param(12, (0, _common.Optional)()),
    _ts_param(13, (0, _common.Optional)()),
    _ts_param(14, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _bullmq1.Queue === "undefined" ? Object : _bullmq1.Queue,
        typeof _services.AulaUnidadesService === "undefined" ? Object : _services.AulaUnidadesService,
        typeof _services.AulaMaterialesService === "undefined" ? Object : _services.AulaMaterialesService,
        typeof _services.AulaSolicitudesService === "undefined" ? Object : _services.AulaSolicitudesService,
        typeof _services.AulaTareasService === "undefined" ? Object : _services.AulaTareasService,
        typeof _services.AulaEntregasService === "undefined" ? Object : _services.AulaEntregasService,
        typeof _services.AulaCalificacionesService === "undefined" ? Object : _services.AulaCalificacionesService,
        typeof _services.AulaRecordatoriosService === "undefined" ? Object : _services.AulaRecordatoriosService,
        typeof _services.AulaInteraccionService === "undefined" ? Object : _services.AulaInteraccionService,
        typeof _services.AulaActividadService === "undefined" ? Object : _services.AulaActividadService
    ])
], AulaVirtualService);

//# sourceMappingURL=aula-virtual.service.js.map