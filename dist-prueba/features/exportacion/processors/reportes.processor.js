"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReportesProcessor", {
    enumerable: true,
    get: function() {
        return ReportesProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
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
let ReportesProcessor = class ReportesProcessor extends _bullmq.WorkerHost {
    async process(job) {
        this.logger.log(`Generando reporte asíncrono [${job.data.dto.tipo}] (job ${job.id}) para ${job.data.usuario.username}`);
        try {
            const resultado = await this.reportesCola.procesarTrabajo(job);
            this.logger.log(`Reporte completado (job ${job.id}): ${resultado.nombreArchivo} (${resultado.tamanoBytes} bytes)`);
            return resultado;
        } catch (error) {
            this.logger.error(`Error generando reporte (job ${job.id}): ${error.message}`, error.stack);
            throw error;
        }
    }
    constructor(reportesCola){
        super(), this.reportesCola = reportesCola, this.logger = new _common.Logger(ReportesProcessor.name);
    }
};
ReportesProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.REPORTS),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.ReportesColaService === "undefined" ? Object : _services.ReportesColaService
    ])
], ReportesProcessor);

//# sourceMappingURL=reportes.processor.js.map