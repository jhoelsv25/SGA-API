"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotificacionesModule", {
    enumerable: true,
    get: function() {
        return NotificacionesModule;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _queuesconstants = require("../../core/queues/queues.constants");
const _queuesmodule = require("../../core/queues/queues.module");
const _notificacionescontroller = require("./notificaciones.controller");
const _notificacionesservice = require("./notificaciones.service");
const _services = require("./services");
const _repositories = require("./repositories");
const _strategies = require("./strategies");
const _processors = require("./processors");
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
let NotificacionesModule = class NotificacionesModule {
};
NotificacionesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _queuesmodule.QueuesModule,
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.NOTIFICATIONS
            })
        ],
        controllers: [
            _notificacionescontroller.NotificacionesController
        ],
        providers: [
            _repositories.NotificacionesRepository,
            _services.NotificacionesRealtimeEmitter,
            _notificacionesservice.NotificacionesService,
            _strategies.InAppNotificationStrategy,
            _strategies.EmailNotificationStrategy,
            _strategies.PushNotificationStrategy,
            _strategies.WebhookNotificationStrategy,
            _processors.NotificationsProcessor
        ],
        exports: [
            _notificacionesservice.NotificacionesService,
            _services.NotificacionesRealtimeEmitter
        ]
    })
], NotificacionesModule);

//# sourceMappingURL=notificaciones.module.js.map