"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotificacionesService", {
    enumerable: true,
    get: function() {
        return NotificacionesService;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _bullmq1 = require("bullmq");
const _queuesconstants = require("../../core/queues/queues.constants");
const _repositories = require("./repositories");
const _config = require("@nestjs/config");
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
let NotificacionesService = class NotificacionesService {
    /**
   * Método público y transversal para que cualquier módulo del sistema
   * (matrículas, asistencias, horarios, libretas, tareas) emita notificaciones
   * encoladas en BullMQ con fallback automático a inserción directa.
   */ async enviar(params) {
        if (this.notificationsQueue) {
            try {
                await this.notificationsQueue.add("enviar-notificacion", params, {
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
                this.logger.warn(`No se pudo encolar notificación en BullMQ (${queueError.message}), despachando directamente...`);
            }
        }
        // Fallback directo a base de datos si Redis no está disponible
        try {
            const inserted = await this.repository.insertDirect(params);
            if (this.emitter) {
                this.emitter.emit(inserted);
            }
            if (this.pushStrategy) {
                this.pushStrategy.enviar(params).catch((err)=>{
                    this.logger.warn(`Error en envío directo de Web Push: ${err.message}`);
                });
            }
            if (this.emailStrategy && params.canales?.includes("email")) {
                this.emailStrategy.enviar(params).catch((err)=>{
                    this.logger.warn(`Error en envío directo de Email: ${err.message}`);
                });
            }
            if (this.webhookStrategy && params.canales?.includes("webhook")) {
                this.webhookStrategy.enviar(params).catch((err)=>{
                    this.logger.warn(`Error en envío directo de Webhook: ${err.message}`);
                });
            }
        } catch (insertError) {
            this.logger.error(`Error al persistir notificación directamente: ${insertError.message}`, insertError.stack);
        }
    }
    /**
   * Consulta la bandeja personal del usuario actual (solo sus notificaciones)
   */ async obtenerBandeja(usuarioId, query) {
        return this.repository.findByUsuario(usuarioId, query);
    }
    /**
   * Obtiene el conteo de notificaciones no leídas para la campana en tiempo real
   */ async obtenerConteoNoLeidas(usuarioId) {
        const unreadCount = await this.repository.countUnread(usuarioId);
        return {
            unreadCount
        };
    }
    /**
   * Marca una notificación específica como leída (al abrirla)
   */ async marcarComoLeida(id, usuarioId) {
        const updated = await this.repository.markAsRead(id, usuarioId);
        if (!updated) {
            throw new _common.NotFoundException("Notificación no encontrada o no pertenece al usuario.");
        }
        return {
            message: "Notificación marcada como leída.",
            id
        };
    }
    /**
   * Marca todas las notificaciones pendientes como leídas
   */ async marcarTodasComoLeidas(usuarioId) {
        const actualizadas = await this.repository.markAllAsRead(usuarioId);
        return {
            message: "Todas las notificaciones han sido marcadas como leídas.",
            actualizadas
        };
    }
    /**
   * Elimina una notificación específica del usuario
   */ async eliminar(id, usuarioId) {
        const deleted = await this.repository.delete(id, usuarioId);
        if (!deleted) {
            throw new _common.NotFoundException("Notificación no encontrada o no pertenece al usuario.");
        }
        return {
            message: "Notificación eliminada correctamente.",
            id
        };
    }
    /**
   * Elimina todas las notificaciones que ya han sido leídas
   */ async eliminarTodasLeidas(usuarioId) {
        const eliminadas = await this.repository.deleteAllRead(usuarioId);
        return {
            message: "Todas las notificaciones leídas han sido eliminadas.",
            eliminadas
        };
    }
    getVapidPublicKey() {
        const publicKey = this.configService?.get("VAPID_PUBLIC_KEY") || process.env.VAPID_PUBLIC_KEY || "";
        return {
            publicKey
        };
    }
    async suscribirPush(usuarioId, dto) {
        await this.repository.guardarSuscripcionPush({
            usuarioId,
            endpoint: dto.endpoint,
            p256dh: dto.keys.p256dh,
            auth: dto.keys.auth,
            dispositivo: dto.dispositivo
        });
        return {
            message: "Dispositivo suscrito exitosamente a notificaciones push."
        };
    }
    async desuscribirPush(dto) {
        await this.repository.eliminarSuscripcionPush(dto.endpoint);
        return {
            message: "Dispositivo desuscrito de notificaciones push."
        };
    }
    constructor(repository, configService, notificationsQueue, emitter, pushStrategy, emailStrategy, webhookStrategy){
        this.repository = repository;
        this.configService = configService;
        this.notificationsQueue = notificationsQueue;
        this.emitter = emitter;
        this.pushStrategy = pushStrategy;
        this.emailStrategy = emailStrategy;
        this.webhookStrategy = webhookStrategy;
        this.logger = new _common.Logger(NotificacionesService.name);
    }
};
NotificacionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(2, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.NOTIFICATIONS)),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.NotificacionesRepository === "undefined" ? Object : _repositories.NotificacionesRepository,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _bullmq1.Queue === "undefined" ? Object : _bullmq1.Queue,
        Object,
        Object,
        Object,
        Object
    ])
], NotificacionesService);

//# sourceMappingURL=notificaciones.service.js.map