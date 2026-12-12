"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LimpiezaColasProcessor", {
    enumerable: true,
    get: function() {
        return LimpiezaColasProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _limpiezacolasservice = require("../limpieza-colas.service");
const _queuesconstants = require("../queues.constants");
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
let LimpiezaColasProcessor = class LimpiezaColasProcessor extends _bullmq.WorkerHost {
    async process(job) {
        if (job.name === _queuesconstants.JOB_LIMPIAR_COLAS) {
            await this.limpiezaColasService.ejecutarMantenimientoDiario();
            return;
        }
        this.logger.warn(`Trabajo desconocido en cola de mantenimiento: ${job.name}`);
    }
    constructor(limpiezaColasService){
        super(), this.limpiezaColasService = limpiezaColasService, this.logger = new _common.Logger(LimpiezaColasProcessor.name);
    }
};
LimpiezaColasProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.MANTENIMIENTO),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _limpiezacolasservice.LimpiezaColasService === "undefined" ? Object : _limpiezacolasservice.LimpiezaColasService
    ])
], LimpiezaColasProcessor);

//# sourceMappingURL=limpieza-colas.processor.js.map