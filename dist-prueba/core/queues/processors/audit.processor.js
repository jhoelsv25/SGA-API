"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditProcessor", {
    enumerable: true,
    get: function() {
        return AuditProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _database = require("../../database");
const _schema = require("../../database/schema");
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let AuditProcessor = class AuditProcessor extends _bullmq.WorkerHost {
    async process(job) {
        const params = job.data;
        try {
            await this.db.insert(_schema.bitacoraAuditoria).values({
                usuarioId: params.usuarioId ?? null,
                accion: params.accion,
                tabla: params.tabla,
                registroId: params.registroId ?? null,
                valorAnterior: params.valorAnterior ?? null,
                valorNuevo: params.valorNuevo ?? null,
                direccionIp: params.direccionIp ?? null
            });
        } catch (error) {
            this.logger.error(`Error al persistir auditoría en cola (${job.id}): ${error.message}`, error.stack);
            throw error;
        }
    }
    constructor(db){
        super(), this.db = db, this.logger = new _common.Logger(AuditProcessor.name);
    }
};
AuditProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.AUDIT),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AuditProcessor);

//# sourceMappingURL=audit.processor.js.map