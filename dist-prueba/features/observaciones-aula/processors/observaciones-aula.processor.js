"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesAulaProcessor", {
    enumerable: true,
    get: function() {
        return ObservacionesAulaProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _constants = require("../constants");
const _services = require("../services");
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
let ObservacionesAulaProcessor = class ObservacionesAulaProcessor extends _bullmq.WorkerHost {
    async process(job) {
        try {
            if (job.name === _constants.QUEUE_JOB_RECORDAR_COMPROMISOS_OBS) {
                const enviados = await this.ejecucion.recordarRevisiones();
                this.logger.log(`Recordatorios de revisión de observaciones enviados: ${enviados}`);
            }
        } catch (error) {
            this.logger.error(`Falló el proceso ${job.name}: ${error.message}`);
            throw error;
        }
    }
    constructor(ejecucion){
        super(), this.ejecucion = ejecucion, this.logger = new _common.Logger(ObservacionesAulaProcessor.name);
    }
};
ObservacionesAulaProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.OBSERVACIONES_AULA),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.ObservacionesEjecucionService === "undefined" ? Object : _services.ObservacionesEjecucionService
    ])
], ObservacionesAulaProcessor);

//# sourceMappingURL=observaciones-aula.processor.js.map