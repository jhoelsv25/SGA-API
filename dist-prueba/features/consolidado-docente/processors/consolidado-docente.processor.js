"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConsolidadoDocenteProcessor", {
    enumerable: true,
    get: function() {
        return ConsolidadoDocenteProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _compromisosconsolidadoservice = require("../services/compromisos-consolidado.service");
const _constants = require("../constants");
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
let ConsolidadoDocenteProcessor = class ConsolidadoDocenteProcessor extends _bullmq.WorkerHost {
    async process(job) {
        try {
            if (job.name === _constants.JOB_RECORDAR_COMPROMISOS) {
                const enviados = await this.compromisos.recordarCompromisosDeHoy();
                this.logger.log(`Recordatorios de compromisos enviados: ${enviados}`);
            }
        } catch (error) {
            this.logger.error(`Falló el proceso ${job.name}: ${error.message}`);
            throw error;
        }
    }
    constructor(compromisos){
        super(), this.compromisos = compromisos, this.logger = new _common.Logger(ConsolidadoDocenteProcessor.name);
    }
};
ConsolidadoDocenteProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.CONSOLIDADO_DOCENTE),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _compromisosconsolidadoservice.CompromisosConsolidadoService === "undefined" ? Object : _compromisosconsolidadoservice.CompromisosConsolidadoService
    ])
], ConsolidadoDocenteProcessor);

//# sourceMappingURL=consolidado-docente.processor.js.map