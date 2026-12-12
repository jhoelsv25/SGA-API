"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotificacionesController", {
    enumerable: true,
    get: function() {
        return NotificacionesController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _notificacionesservice = require("./notificaciones.service");
const _services = require("./services");
const _dto = require("./dto");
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
let NotificacionesController = class NotificacionesController {
    stream(user) {
        return this.realtimeEmitter.getStream(user.id);
    }
    async obtenerBandeja(user, query) {
        return this.notificacionesService.obtenerBandeja(user.id, query);
    }
    async obtenerConteo(user) {
        return this.notificacionesService.obtenerConteoNoLeidas(user.id);
    }
    async marcarComoLeida(id, user) {
        return this.notificacionesService.marcarComoLeida(id, user.id);
    }
    async marcarTodasComoLeidas(user) {
        return this.notificacionesService.marcarTodasComoLeidas(user.id);
    }
    async eliminarTodasLeidas(user) {
        return this.notificacionesService.eliminarTodasLeidas(user.id);
    }
    async eliminar(id, user) {
        return this.notificacionesService.eliminar(id, user.id);
    }
    // ─────────────── Web Push Notifications ───────────────
    getVapidPublicKey() {
        return this.notificacionesService.getVapidPublicKey();
    }
    async suscribirPush(dto, user) {
        return this.notificacionesService.suscribirPush(user.id, dto);
    }
    async desuscribirPush(dto) {
        return this.notificacionesService.desuscribirPush(dto);
    }
    async enviarPruebaPush(user) {
        await this.notificacionesService.enviar({
            usuarioId: user.id,
            titulo: "🔔 Notificación Push Activa",
            mensaje: "¡Excelente! Tu equipo está vinculado y recibirá recordatorios de tareas, exámenes y comunicados.",
            tipo: "informacion",
            enlaceUrl: "/admin/notificaciones",
            canales: [
                "push",
                "in_app"
            ]
        });
        return {
            message: "Notificación de prueba enviada."
        };
    }
    constructor(notificacionesService, realtimeEmitter){
        this.notificacionesService = notificacionesService;
        this.realtimeEmitter = realtimeEmitter;
    }
};
_ts_decorate([
    (0, _common.Sse)("stream"),
    (0, _swagger.ApiOperation)({
        summary: "Canal Server-Sent Events (SSE) para recibir notificaciones en tiempo real"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", typeof Observable === "undefined" ? Object : Observable)
], NotificacionesController.prototype, "stream", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Consultar la bandeja de notificaciones del usuario autenticado (con cursor)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PaginatedNotificacionesResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.NotificacionQueryDto === "undefined" ? Object : _dto.NotificacionQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "obtenerBandeja", null);
_ts_decorate([
    (0, _common.Get)("conteo-no-leidas"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener el conteo de notificaciones no leídas para la campana"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                unreadCount: 3
            }
        }
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "obtenerConteo", null);
_ts_decorate([
    (0, _common.Patch)(":id/leer"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Marcar una notificación como leída al abrirla"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                message: "Notificación marcada como leída.",
                id: "..."
            }
        }
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "marcarComoLeida", null);
_ts_decorate([
    (0, _common.Patch)("leer-todas"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Marcar todas las notificaciones pendientes como leídas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                message: "...",
                actualizadas: 5
            }
        }
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "marcarTodasComoLeidas", null);
_ts_decorate([
    (0, _common.Delete)("leidas/todas"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar todas las notificaciones leídas de la bandeja"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                message: "...",
                eliminadas: 4
            }
        }
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "eliminarTodasLeidas", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar una notificación específica"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                message: "Notificación eliminada correctamente.",
                id: "..."
            }
        }
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "eliminar", null);
_ts_decorate([
    (0, _common.Get)("push/public-key"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener clave pública VAPID para suscripción Web Push"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                publicKey: "..."
            }
        }
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Object)
], NotificacionesController.prototype, "getVapidPublicKey", null);
_ts_decorate([
    (0, _common.Post)("push/subscribe"),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Registrar suscripción de dispositivo a notificaciones Web Push"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        schema: {
            example: {
                message: "Dispositivo suscrito exitosamente."
            }
        }
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SuscribirPushDto === "undefined" ? Object : _dto.SuscribirPushDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "suscribirPush", null);
_ts_decorate([
    (0, _common.Post)("push/unsubscribe"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar suscripción de dispositivo a notificaciones Web Push"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                message: "Dispositivo desuscrito."
            }
        }
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.DesuscribirPushDto === "undefined" ? Object : _dto.DesuscribirPushDto
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "desuscribirPush", null);
_ts_decorate([
    (0, _common.Post)("push/test"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Enviar notificación push de prueba al usuario actual"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        schema: {
            example: {
                message: "Notificación de prueba enviada."
            }
        }
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], NotificacionesController.prototype, "enviarPruebaPush", null);
NotificacionesController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunicación - Notificaciones Personales"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("notificaciones"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _services.NotificacionesRealtimeEmitter === "undefined" ? Object : _services.NotificacionesRealtimeEmitter
    ])
], NotificacionesController);

//# sourceMappingURL=notificaciones.controller.js.map