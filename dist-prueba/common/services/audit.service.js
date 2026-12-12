"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditService", {
    enumerable: true,
    get: function() {
        return AuditService;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _bullmq1 = require("bullmq");
const _nestjscls = require("nestjs-cls");
const _database = require("../../core/database");
const _schema = require("../../core/database/schema");
const _queuesconstants = require("../../core/queues/queues.constants");
const _actorrealutil = require("../utils/actor-real.util");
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
let AuditService = class AuditService {
    async log(evento) {
        const params = this.conActorReal(evento);
        if (this.auditQueue) {
            try {
                await this.auditQueue.add("registrar-evento", params, {
                    attempts: 3,
                    backoff: {
                        type: "exponential",
                        delay: 1000
                    },
                    removeOnComplete: true,
                    removeOnFail: _queuesconstants.RETENCION_FALLIDOS_DEFECTO
                });
                return;
            } catch (queueError) {
                this.logger.warn(`No se pudo encolar en BullMQ (${queueError.message}), insertando directamente en BD...`);
            }
        }
        // Inserción directa (fallback si la cola no está disponible o en pruebas)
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
            this.logger.warn(`No se pudo registrar en bitácora de auditoría: ${error.message}`);
        }
    }
    /** En una vista simulada deja constancia de quién actuó en realidad (RF-001 V4). */ conActorReal(evento) {
        if (!this.cls?.isActive()) return evento;
        const actor = this.cls.get(_actorrealutil.CLAVE_ACTOR_REAL);
        if (!actor) return evento;
        return {
            ...evento,
            valorNuevo: {
                ...evento.valorNuevo ?? {},
                vistaSimuladaPor: {
                    usuarioId: actor.userId,
                    usuario: actor.username,
                    rol: actor.role
                }
            }
        };
    }
    constructor(db, auditQueue, cls){
        this.db = db;
        this.auditQueue = auditQueue;
        this.cls = cls;
        this.logger = new _common.Logger(AuditService.name);
    }
};
AuditService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(1, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.AUDIT)),
    _ts_param(2, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _bullmq1.Queue === "undefined" ? Object : _bullmq1.Queue,
        typeof _nestjscls.ClsService === "undefined" ? Object : _nestjscls.ClsService
    ])
], AuditService);

//# sourceMappingURL=audit.service.js.map