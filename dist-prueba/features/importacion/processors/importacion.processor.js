"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionProcessor", {
    enumerable: true,
    get: function() {
        return ImportacionProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _importacionservice = require("../importacion.service");
const _fotosimportservice = require("../services/fotos-import.service");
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
let ImportacionProcessor = class ImportacionProcessor extends _bullmq.WorkerHost {
    async process(job) {
        if (job.name === "importar-fotos") {
            this.logger.log(`Procesando trabajo de fotos (${job.id}) en segundo plano (BullMQ)...`);
            return this.fotosImportService.procesarFotosJob(job.data, job);
        }
        this.logger.log(`Procesando trabajo de importación (${job.id}) en segundo plano (BullMQ)...`);
        const { dto, actorId, ip, anioAcademicoId } = job.data;
        try {
            const resultado = await this.importacionService.ejecutarProcesoLote(dto, actorId, ip, job, anioAcademicoId);
            this.logger.log(`Trabajo de importación (${job.id}) completado con éxito: ${resultado.importadosCount} importados, ${resultado.omitidosCount} omitidos`);
            return resultado;
        } catch (error) {
            this.logger.error(`Error al ejecutar trabajo de importación (${job.id}): ${error.message}`, error.stack);
            throw error;
        }
    }
    constructor(importacionService, fotosImportService){
        super(), this.importacionService = importacionService, this.fotosImportService = fotosImportService, this.logger = new _common.Logger(ImportacionProcessor.name);
    }
};
ImportacionProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.IMPORTACION),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _importacionservice.ImportacionService === "undefined" ? Object : _importacionservice.ImportacionService,
        typeof _fotosimportservice.FotosImportService === "undefined" ? Object : _fotosimportservice.FotosImportService
    ])
], ImportacionProcessor);

//# sourceMappingURL=importacion.processor.js.map