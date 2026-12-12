"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotificationsProcessor", {
    enumerable: true,
    get: function() {
        return NotificationsProcessor;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _strategies = require("../strategies");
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
let NotificationsProcessor = class NotificationsProcessor extends _bullmq.WorkerHost {
    async process(job) {
        const params = job.data;
        const canales = params.canales && params.canales.length > 0 ? params.canales : [
            "in_app",
            "push"
        ];
        this.logger.debug(`Procesando job BullMQ ${job.id} de notificación para usuario ${params.usuarioId} en canales: ${canales.join(", ")}`);
        for (const canal of canales){
            try {
                if (canal === "in_app") {
                    await this.inAppStrategy.enviar(params);
                } else if (canal === "push") {
                    await this.pushStrategy.enviar(params);
                } else if (canal === "email") {
                    await this.emailStrategy.enviar(params);
                } else if (canal === "webhook") {
                    await this.webhookStrategy.enviar(params);
                }
            } catch (error) {
                this.logger.error(`Error en canal ${canal} para notificación (${job.id}): ${error.message}`, error.stack);
            }
        }
    }
    constructor(inAppStrategy, emailStrategy, pushStrategy, webhookStrategy){
        super(), this.inAppStrategy = inAppStrategy, this.emailStrategy = emailStrategy, this.pushStrategy = pushStrategy, this.webhookStrategy = webhookStrategy, this.logger = new _common.Logger(NotificationsProcessor.name);
    }
};
NotificationsProcessor = _ts_decorate([
    (0, _bullmq.Processor)(_queuesconstants.QUEUES.NOTIFICATIONS),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _strategies.InAppNotificationStrategy === "undefined" ? Object : _strategies.InAppNotificationStrategy,
        typeof _strategies.EmailNotificationStrategy === "undefined" ? Object : _strategies.EmailNotificationStrategy,
        typeof _strategies.PushNotificationStrategy === "undefined" ? Object : _strategies.PushNotificationStrategy,
        typeof _strategies.WebhookNotificationStrategy === "undefined" ? Object : _strategies.WebhookNotificationStrategy
    ])
], NotificationsProcessor);

//# sourceMappingURL=notifications.processor.js.map