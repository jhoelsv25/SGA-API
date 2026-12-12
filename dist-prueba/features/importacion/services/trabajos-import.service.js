"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TrabajosImportService", {
    enumerable: true,
    get: function() {
        return TrabajosImportService;
    }
});
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _rxjs = require("rxjs");
const _operators = require("rxjs/operators");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _utils = require("../utils");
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
let TrabajosImportService = class TrabajosImportService {
    async consultarEstadoJob(jobId) {
        const job = await this.importacionQueue.getJob(jobId);
        if (!job) {
            throw new _common.NotFoundException(`Trabajo de importación con ID ${jobId} no encontrado.`);
        }
        const rawState = await job.getState();
        const progreso = typeof job.progress === "number" ? job.progress : 0;
        let estado = "en_cola";
        if (rawState === "active") estado = "procesando";
        else if (rawState === "completed") estado = "completado";
        else if (rawState === "failed") estado = "fallido";
        const returnvalue = job.returnvalue;
        const mensaje = estado === "completado" ? returnvalue?.mensaje || "Importación masiva completada con éxito." : estado === "procesando" ? `Procesando registros (${progreso}%)...` : estado === "fallido" ? job.failedReason || "Error en el procesamiento del lote." : "En cola de espera BullMQ...";
        return {
            jobId: String(job.id),
            estado,
            progreso,
            mensaje,
            resultado: rawState === "completed" ? returnvalue : undefined,
            error: rawState === "failed" ? job.failedReason || "Error al procesar el archivo de importación." : undefined
        };
    }
    streamProgresoJob(jobId) {
        return (0, _rxjs.timer)(0, 800).pipe((0, _operators.switchMap)(async ()=>{
            try {
                const estado = await this.consultarEstadoJob(jobId);
                return {
                    data: estado
                };
            } catch (err) {
                const mensaje = err instanceof Error ? err.message : "Error al consultar estado.";
                return {
                    data: {
                        jobId,
                        estado: "fallido",
                        progreso: 0,
                        error: mensaje
                    }
                };
            }
        }), (0, _operators.takeWhile)((evento)=>{
            const data = evento.data;
            return data?.estado !== "completado" && data?.estado !== "fallido";
        }, true));
    }
    async generarReporteCredencialesExcel(jobId, contexto) {
        const job = await this.importacionQueue.getJob(jobId);
        if (!job) {
            throw new _common.NotFoundException(`Trabajo de importación con ID ${jobId} no encontrado.`);
        }
        const estado = await job.getState();
        if (estado !== "completed") {
            throw new _common.BadRequestException(`El trabajo de importación no ha finalizado (estado actual: ${estado}).`);
        }
        const returnvalue = job.returnvalue;
        const credenciales = returnvalue?.credenciales || [];
        return (0, _utils.construirExcelCredenciales)(credenciales, contexto);
    }
    constructor(importacionQueue){
        this.importacionQueue = importacionQueue;
    }
};
TrabajosImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.IMPORTACION)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Queue === "undefined" ? Object : Queue
    ])
], TrabajosImportService);

//# sourceMappingURL=trabajos-import.service.js.map