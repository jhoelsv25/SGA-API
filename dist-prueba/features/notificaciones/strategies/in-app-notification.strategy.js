"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InAppNotificationStrategy", {
    enumerable: true,
    get: function() {
        return InAppNotificationStrategy;
    }
});
const _common = require("@nestjs/common");
const _repositories = require("../repositories");
const _services = require("../services");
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
let InAppNotificationStrategy = class InAppNotificationStrategy {
    async enviar(params) {
        const inserted = await this.repository.insertDirect(params);
        if (this.emitter) {
            this.emitter.emit(inserted);
        }
        this.logger.debug(`Notificación in-app persistida para usuario ${params.usuarioId} [${params.tipo || "informacion"}]`);
    }
    constructor(repository, emitter){
        this.repository = repository;
        this.emitter = emitter;
        this.canal = "in_app";
        this.logger = new _common.Logger(InAppNotificationStrategy.name);
    }
};
InAppNotificationStrategy = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.NotificacionesRepository === "undefined" ? Object : _repositories.NotificacionesRepository,
        typeof _services.NotificacionesRealtimeEmitter === "undefined" ? Object : _services.NotificacionesRealtimeEmitter
    ])
], InAppNotificationStrategy);

//# sourceMappingURL=in-app-notification.strategy.js.map