"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "WebhookNotificationStrategy", {
    enumerable: true,
    get: function() {
        return WebhookNotificationStrategy;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _notificacionesrepository = require("../repositories/notificaciones.repository");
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
let WebhookNotificationStrategy = class WebhookNotificationStrategy {
    async enviar(params) {
        const contacto = await this.repository.findDatosContactoUsuario(params.usuarioId);
        const webhookUrl = this.configService?.get("WEBHOOK_NOTIFICACIONES_URL") || process.env.WEBHOOK_NOTIFICACIONES_URL;
        const payload = {
            evento: "notificacion.alerta",
            usuarioId: params.usuarioId,
            destinatario: {
                nombre: contacto?.nombreCompleto || "Usuario",
                celular: contacto?.celular || null,
                correo: contacto?.correo || null
            },
            titulo: params.titulo,
            mensaje: params.mensaje,
            tipo: params.tipo ?? "alerta",
            enlaceUrl: params.enlaceUrl ?? null,
            fecha: new Date().toISOString()
        };
        if (webhookUrl) {
            try {
                const response = await fetch(webhookUrl, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "User-Agent": "SGA-Colegio-Notifier/1.0"
                    },
                    body: JSON.stringify(payload)
                });
                if (!response.ok) {
                    this.logger.warn(`[Webhook Strategy] Gateway respondió con status ${response.status} para usuario ${params.usuarioId}`);
                } else {
                    this.logger.log(`[Webhook Strategy] Alerta despachada exitosamente a gateway ${webhookUrl} para ${contacto?.celular || "sin teléfono"}`);
                }
            } catch (err) {
                this.logger.error(`[Webhook Strategy] Error al despachar a webhook externo: ${err.message}`);
            }
        } else {
            this.logger.log(`[Webhook Strategy] (Simulación / Webhook no configurado) Despacho para ${contacto?.nombreCompleto || params.usuarioId} (${contacto?.celular || "Sin celular"}): "${params.titulo} - ${params.mensaje}"`);
        }
    }
    constructor(repository, configService){
        this.repository = repository;
        this.configService = configService;
        this.canal = "webhook";
        this.logger = new _common.Logger(WebhookNotificationStrategy.name);
    }
};
WebhookNotificationStrategy = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _notificacionesrepository.NotificacionesRepository === "undefined" ? Object : _notificacionesrepository.NotificacionesRepository,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], WebhookNotificationStrategy);

//# sourceMappingURL=webhook-notification.strategy.js.map