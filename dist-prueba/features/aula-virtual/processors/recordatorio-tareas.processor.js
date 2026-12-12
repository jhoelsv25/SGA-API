"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RecordatorioTareasProcessor", {
    enumerable: true,
    get: function() {
        return RecordatorioTareasProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _constants = require("../constants");
const _aulavirtualservice = require("../aula-virtual.service");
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
let RecordatorioTareasProcessor = class RecordatorioTareasProcessor extends _bullmq.WorkerHost {
    async process(job) {
        try {
            if (job.name === _constants.JOB_RECORDATORIO_TAREAS) {
                const resultado = await this.service.procesarRecordatoriosYVencimientos();
                if (resultado.recordatoriosEnviados > 0 || resultado.vencimientosEnviados > 0) {
                    this.logger.log(`Recordatorios enviados: ${resultado.recordatoriosEnviados}, Vencimientos notificados: ${resultado.vencimientosEnviados}`);
                }
            }
        } catch (error) {
            const err = error;
            const causa = err.cause?.message ? ` | Causa PG: ${err.cause.message}` : "";
            this.logger.error(`Falló el proceso ${job.name}: ${err.message}${causa}`);
            throw error;
        }
    }
    constructor(service){
        super(), this.service = service, this.logger = new _common.Logger(RecordatorioTareasProcessor.name);
    }
};
RecordatorioTareasProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.AULA_VIRTUAL),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _aulavirtualservice.AulaVirtualService === "undefined" ? Object : _aulavirtualservice.AulaVirtualService
    ])
], RecordatorioTareasProcessor);

//# sourceMappingURL=recordatorio-tareas.processor.js.map