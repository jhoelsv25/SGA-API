"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "QueuesModule", {
    enumerable: true,
    get: function() {
        return QueuesModule;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _limpiezacolasservice = require("./limpieza-colas.service");
const _auditprocessor = require("./processors/audit.processor");
const _limpiezacolasprocessor = require("./processors/limpieza-colas.processor");
const _queuesconstants = require("./queues.constants");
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
let QueuesModule = class QueuesModule {
};
QueuesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _bullmq.BullModule.forRootAsync({
                inject: [
                    _config.ConfigService
                ],
                useFactory: (configService)=>{
                    const redisUrl = configService.get("REDIS_URL", "redis://localhost:6379");
                    return {
                        connection: {
                            url: redisUrl,
                            // Upstash: el usuario no tiene permiso para INFO (ready check de ioredis)
                            enableReadyCheck: false,
                            // BullMQ ejecuta INFO para validar la versión; Upstash lo deniega a este usuario
                            skipVersionCheck: true
                        },
                        defaultJobOptions: {
                            removeOnComplete: _queuesconstants.RETENCION_COMPLETADOS_DEFECTO,
                            removeOnFail: _queuesconstants.RETENCION_FALLIDOS_DEFECTO
                        }
                    };
                }
            }),
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.AUDIT
            }),
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.NOTIFICATIONS
            }),
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.MANTENIMIENTO
            })
        ],
        providers: [
            _auditprocessor.AuditProcessor,
            _limpiezacolasservice.LimpiezaColasService,
            _limpiezacolasprocessor.LimpiezaColasProcessor
        ],
        exports: [
            _bullmq.BullModule
        ]
    })
], QueuesModule);

//# sourceMappingURL=queues.module.js.map