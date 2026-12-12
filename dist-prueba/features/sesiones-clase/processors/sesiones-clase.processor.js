"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesClaseProcessor", {
    enumerable: true,
    get: function() {
        return SesionesClaseProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _constants = require("../constants");
const _sesionesclaseservice = require("../sesiones-clase.service");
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
let SesionesClaseProcessor = class SesionesClaseProcessor extends _bullmq.WorkerHost {
    async process(job) {
        try {
            if (job.name === _constants.JOB_GENERAR_SESIONES) {
                const creadas = await this.service.generarDelDia();
                this.logger.log(`Sesiones generadas: ${creadas}`);
            } else if (job.name === _constants.JOB_AVISAR_JUSTIFICACIONES_VENCIDAS) {
                const avisadas = await this.service.avisarSolicitudesVencidas();
                this.logger.log(`Justificaciones vencidas avisadas: ${avisadas}`);
            } else if (job.name === _constants.JOB_EVALUAR_ALERTAS) {
                await this.service.evaluarAlertas();
            } else if (job.name === _constants.JOB_CERRAR_SESIONES_VENCIDAS) {
                const cerradas = await this.service.cerrarVencidas();
                if (cerradas > 0) {
                    this.logger.log(`Sesiones vencidas marcadas como no cumplidas: ${cerradas}`);
                }
            } else if (job.name === _constants.JOB_CERRAR_SESIONES) {
                // La fecha es la programada: si el trabajo corre atrasado, no cierra el día en curso.
                await this.service.cerrarDelDia((0, _marcacionreglasutil.fechaEnColegio)(job.opts.prevMillis));
                this.logger.log("Sesiones del día cerradas.");
            }
        } catch (error) {
            this.logger.error(`Falló el proceso ${job.name}: ${error.message}`);
            throw error;
        }
    }
    constructor(service){
        super(), this.service = service, this.logger = new _common.Logger(SesionesClaseProcessor.name);
    }
};
SesionesClaseProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.SESIONES_CLASE),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _sesionesclaseservice.SesionesClaseService === "undefined" ? Object : _sesionesclaseservice.SesionesClaseService
    ])
], SesionesClaseProcessor);

//# sourceMappingURL=sesiones-clase.processor.js.map