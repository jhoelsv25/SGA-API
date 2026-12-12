"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PushNotificationStrategy", {
    enumerable: true,
    get: function() {
        return PushNotificationStrategy;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _webpush = /*#__PURE__*/ _interop_require_wildcard(require("web-push"));
const _repositories = require("../repositories");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
let PushNotificationStrategy = class PushNotificationStrategy {
    async enviar(params) {
        if (!this.vapidConfigurado) return;
        const suscripciones = await this.repository.obtenerSuscripcionesPushDeUsuario(params.usuarioId);
        if (!suscripciones.length) return;
        const payload = JSON.stringify({
            title: params.titulo,
            body: params.mensaje,
            icon: "/assets/icons/icon-192x192.png",
            badge: "/assets/icons/icon-72x72.png",
            url: params.enlaceUrl || "/admin/notificaciones",
            tag: params.tipo || "sga-general",
            data: {
                url: params.enlaceUrl || "/admin/notificaciones"
            }
        });
        await Promise.all(suscripciones.map(async (sub)=>{
            try {
                await _webpush.sendNotification({
                    endpoint: sub.endpoint,
                    keys: {
                        p256dh: sub.p256dh,
                        auth: sub.auth
                    }
                }, payload, {
                    TTL: 86400
                });
            } catch (error) {
                const status = error?.statusCode;
                if (status === 404 || status === 410) {
                    this.logger.debug(`Suscripción push caducada para endpoint ${sub.endpoint.slice(0, 30)}... Eliminando.`);
                    await this.repository.eliminarSuscripcionPush(sub.endpoint);
                } else {
                    this.logger.warn(`Fallo al enviar Web Push a usuario ${params.usuarioId}: ${error.message}`);
                }
            }
        }));
    }
    constructor(repository, configService){
        this.repository = repository;
        this.configService = configService;
        this.canal = "push";
        this.logger = new _common.Logger(PushNotificationStrategy.name);
        this.vapidConfigurado = false;
        const publicKey = this.configService.get("VAPID_PUBLIC_KEY");
        const privateKey = this.configService.get("VAPID_PRIVATE_KEY");
        const subject = this.configService.get("VAPID_SUBJECT") || "mailto:soporte@carmelinas.edu.pe";
        if (publicKey && privateKey) {
            try {
                _webpush.setVapidDetails(subject, publicKey, privateKey);
                this.vapidConfigurado = true;
                this.logger.log("Web Push (VAPID) configurado correctamente.");
            } catch (err) {
                this.logger.error(`Error al configurar VAPID en Web Push: ${err.message}`);
            }
        } else {
            this.logger.warn("VAPID_PUBLIC_KEY o VAPID_PRIVATE_KEY no están configuradas en .env.");
        }
    }
};
PushNotificationStrategy = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.NotificacionesRepository === "undefined" ? Object : _repositories.NotificacionesRepository,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], PushNotificationStrategy);

//# sourceMappingURL=push-notification.strategy.js.map