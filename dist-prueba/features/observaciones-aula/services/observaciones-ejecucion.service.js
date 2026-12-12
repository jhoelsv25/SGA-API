"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesEjecucionService", {
    enumerable: true,
    get: function() {
        return ObservacionesEjecucionService;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _utils = require("../../marcaciones/utils");
const _constants = require("../constants");
const _observacionescomunservice = require("./observaciones-comun.service");
const _observacionesnotasservice = require("./observaciones-notas.service");
const _observacionesretroalimentacionservice = require("./observaciones-retroalimentacion.service");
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
let ObservacionesEjecucionService = class ObservacionesEjecucionService {
    async onModuleInit() {
        if (!this.cola) return;
        try {
            await this.cola.upsertJobScheduler(_constants.QUEUE_JOB_RECORDAR_COMPROMISOS_OBS, {
                pattern: _constants.CRON_RECORDAR_COMPROMISOS_OBS,
                tz: "America/Lima"
            }, {
                name: _constants.QUEUE_JOB_RECORDAR_COMPROMISOS_OBS,
                data: {}
            });
        } catch (error) {
            this.logger.warn(`No se pudo programar el recordatorio: ${error.message}`);
        }
    }
    detalle(id, actor) {
        return this.notas.detalle(id, actor);
    }
    iniciar(id, dto, actor) {
        return this.notas.iniciar(id, dto, actor);
    }
    registrarNota(id, dto, actor) {
        return this.notas.registrarNota(id, dto, actor);
    }
    editarNota(id, notaId, dto, actor) {
        return this.notas.editarNota(id, notaId, dto, actor);
    }
    cerrarNotas(id, dto, actor) {
        return this.notas.cerrarNotas(id, dto, actor);
    }
    fichaCalificacion(id, actor) {
        return this.notas.fichaCalificacion(id, actor);
    }
    calificar(id, desempeno, dto, actor) {
        return this.notas.calificar(id, desempeno, dto, actor);
    }
    cerrarCalificacion(id, actor) {
        return this.notas.cerrarCalificacion(id, actor);
    }
    corregirCalificacion(id, desempeno, dto, actor) {
        return this.notas.corregirCalificacion(id, desempeno, dto, actor);
    }
    registrarReunion(id, dto, actor) {
        return this.retro.registrarReunion(id, dto, actor);
    }
    agregarCompromiso(id, dto, actor) {
        return this.retro.agregarCompromiso(id, dto, actor);
    }
    corregirCompromiso(id, compromisoId, dto, actor) {
        return this.retro.corregirCompromiso(id, compromisoId, dto, actor);
    }
    cerrarRetroalimentacion(id, dto, actor) {
        return this.retro.cerrarRetroalimentacion(id, dto, actor);
    }
    subirArchivoFirmado(id, archivo, actor) {
        return this.retro.subirArchivoFirmado(id, archivo, actor);
    }
    cerrarCompromiso(compromisoId, dto, actor) {
        return this.retro.cerrarCompromiso(compromisoId, dto, actor);
    }
    seguimientosPorRevisar() {
        return this.retro.seguimientosPorRevisar();
    }
    recordarRevisiones(hoy = (0, _utils.ahoraEnColegio)().fecha) {
        return this.retro.recordarRevisiones(hoy);
    }
    constructor(comun, cola, notasSvc, retroSvc){
        this.cola = cola;
        this.logger = new _common.Logger(ObservacionesEjecucionService.name);
        this.notas = notasSvc ?? new _observacionesnotasservice.ObservacionesNotasService(comun);
        this.retro = retroSvc ?? new _observacionesretroalimentacionservice.ObservacionesRetroalimentacionService(comun);
    }
};
ObservacionesEjecucionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(1, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.OBSERVACIONES_AULA)),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _observacionescomunservice.ObservacionesComunService === "undefined" ? Object : _observacionescomunservice.ObservacionesComunService,
        typeof Queue === "undefined" ? Object : Queue,
        typeof _observacionesnotasservice.ObservacionesNotasService === "undefined" ? Object : _observacionesnotasservice.ObservacionesNotasService,
        typeof _observacionesretroalimentacionservice.ObservacionesRetroalimentacionService === "undefined" ? Object : _observacionesretroalimentacionservice.ObservacionesRetroalimentacionService
    ])
], ObservacionesEjecucionService);

//# sourceMappingURL=observaciones-ejecucion.service.js.map