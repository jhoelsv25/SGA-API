"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReaperturaProcessor", {
    enumerable: true,
    get: function() {
        return ReaperturaProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _constants = require("../constants");
const _aniosservice = require("../anios.service");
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
let ReaperturaProcessor = class ReaperturaProcessor extends _bullmq.WorkerHost {
    async process(job) {
        if (job.name === "cerrar-reaperturas") {
            try {
                const cerrados = await this.aniosService.cerrarReaperturasVencidas();
                this.logger.log(`Reaperturas vencidas cerradas: ${cerrados}`);
            } catch (error) {
                this.logger.error(`No se pudieron cerrar las reaperturas vencidas: ${error.message}`);
                throw error;
            }
        } else if (job.name === _constants.JOB_AVISO_FIN_BIMESTRE) {
            try {
                const resultado = await this.aniosService.verificarYNotificarFinBimestre();
                if (resultado.docentesNotificados > 0 || resultado.directivosNotificados > 0) {
                    this.logger.log(`Avisos de fin de periodo: ${resultado.docentesNotificados} docentes, ${resultado.directivosNotificados} directivos`);
                }
            } catch (error) {
                this.logger.error(`Error en aviso de fin de bimestre: ${error.message}`);
                throw error;
            }
        }
    }
    constructor(aniosService){
        super(), this.aniosService = aniosService, this.logger = new _common.Logger(ReaperturaProcessor.name);
    }
};
ReaperturaProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.ANIO_ESCOLAR),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService
    ])
], ReaperturaProcessor);

//# sourceMappingURL=reapertura.processor.js.map