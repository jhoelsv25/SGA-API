"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotificacionesRepository", {
    enumerable: true,
    get: function() {
        return NotificacionesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _utils = require("../../../common/utils");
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
let NotificacionesRepository = class NotificacionesRepository {
    async insertDirect(params) {
        const [inserted] = await this.db.insert(_schema.notificaciones).values({
            usuarioId: params.usuarioId,
            titulo: params.titulo.trim(),
            mensaje: params.mensaje.trim(),
            tipo: params.tipo ?? "informacion",
            enlaceUrl: params.enlaceUrl?.trim() ?? null,
            comunicadoId: params.comunicadoId ?? null,
            sesionClaseId: params.sesionClaseId ?? null,
            leida: false
        }).returning();
        return {
            id: inserted.id,
            usuarioId: inserted.usuarioId,
            titulo: inserted.titulo,
            mensaje: inserted.mensaje,
            tipo: inserted.tipo,
            enlaceUrl: inserted.enlaceUrl,
            comunicadoId: inserted.comunicadoId,
            sesionClaseId: inserted.sesionClaseId,
            leida: inserted.leida,
            leidaEn: inserted.leidaEn ?? null,
            creadoEn: inserted.creadoEn
        };
    }
    async findByUsuario(usuarioId, query) {
        const limit = query?.limit && query.limit > 0 ? query.limit : 20;
        const decodedCursor = (0, _utils.decodeCursor)(query?.cursor);
        const payload = {
            usuarioId,
            soloNoLeidas: Boolean(query?.soloNoLeidas),
            estado: query?.estado || null,
            tipo: query?.tipo || null,
            search: query?.search?.trim() || null,
            cursorCreadoEn: decodedCursor?.creadoEn || null,
            cursorId: decodedCursor?.id || null,
            limit
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_notificaciones(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const jsonResult = result.rows?.[0]?.resultado ?? {};
        const data = (jsonResult.data ?? []).map((item)=>({
                id: item.id,
                usuarioId: item.usuarioId,
                titulo: item.titulo,
                mensaje: item.mensaje,
                tipo: item.tipo,
                enlaceUrl: item.enlaceUrl ?? null,
                comunicadoId: item.comunicadoId ?? null,
                sesionClaseId: item.sesionClaseId ?? null,
                leida: item.leida,
                leidaEn: item.leidaEn ?? null,
                creadoEn: item.creadoEn
            }));
        const unreadCount = Number(jsonResult.unreadCount ?? 0);
        const hasMore = Boolean(jsonResult.hasMore);
        const nextCursor = hasMore && jsonResult.nextCursorId && jsonResult.nextCursorCreadoEn != null ? (0, _utils.encodeCursor)({
            creadoEn: jsonResult.nextCursorCreadoEn,
            id: jsonResult.nextCursorId
        }) : null;
        return {
            data,
            unreadCount,
            nextCursor,
            hasMore,
            limit
        };
    }
    async countUnread(usuarioId) {
        const [row] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)`
        }).from(_schema.notificaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.notificaciones.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.notificaciones.leida, false)));
        return Number(row?.total ?? 0);
    }
    async markAsRead(id, usuarioId) {
        const [updated] = await this.db.update(_schema.notificaciones).set({
            leida: true,
            leidaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.notificaciones.id, id), (0, _drizzleorm.eq)(_schema.notificaciones.usuarioId, usuarioId))).returning({
            id: _schema.notificaciones.id
        });
        return Boolean(updated);
    }
    async markAllAsRead(usuarioId) {
        const updated = await this.db.update(_schema.notificaciones).set({
            leida: true,
            leidaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.notificaciones.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.notificaciones.leida, false))).returning({
            id: _schema.notificaciones.id
        });
        return updated.length;
    }
    async delete(id, usuarioId) {
        const deleted = await this.db.delete(_schema.notificaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.notificaciones.id, id), (0, _drizzleorm.eq)(_schema.notificaciones.usuarioId, usuarioId))).returning({
            id: _schema.notificaciones.id
        });
        return deleted.length > 0;
    }
    async deleteAllRead(usuarioId) {
        const deleted = await this.db.delete(_schema.notificaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.notificaciones.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.notificaciones.leida, true))).returning({
            id: _schema.notificaciones.id
        });
        return deleted.length;
    }
    async guardarSuscripcionPush(datos) {
        await this.db.insert(_schema.suscripcionesPush).values({
            usuarioId: datos.usuarioId,
            endpoint: datos.endpoint,
            p256dh: datos.p256dh,
            auth: datos.auth,
            dispositivo: datos.dispositivo?.slice(0, 150) ?? null
        }).onConflictDoUpdate({
            target: _schema.suscripcionesPush.endpoint,
            set: {
                usuarioId: datos.usuarioId,
                p256dh: datos.p256dh,
                auth: datos.auth,
                dispositivo: datos.dispositivo?.slice(0, 150) ?? null,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }
        });
    }
    async eliminarSuscripcionPush(endpoint) {
        await this.db.delete(_schema.suscripcionesPush).where((0, _drizzleorm.eq)(_schema.suscripcionesPush.endpoint, endpoint));
    }
    async obtenerSuscripcionesPushDeUsuario(usuarioId) {
        return this.db.select({
            id: _schema.suscripcionesPush.id,
            endpoint: _schema.suscripcionesPush.endpoint,
            p256dh: _schema.suscripcionesPush.p256dh,
            auth: _schema.suscripcionesPush.auth
        }).from(_schema.suscripcionesPush).where((0, _drizzleorm.eq)(_schema.suscripcionesPush.usuarioId, usuarioId));
    }
    async findDatosContactoUsuario(usuarioId) {
        const rows = await this.db.select({
            usuarioId: _schema.usuarios.id,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            correo: _schema.personas.correo,
            celular: _schema.personas.celular,
            telefono: _schema.personas.telefono
        }).from(_schema.usuarios).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId)).limit(1);
        if (rows.length === 0) return null;
        const r = rows[0];
        const nombreCompleto = [
            r.nombres,
            r.apellidoPaterno,
            r.apellidoMaterno
        ].filter(Boolean).join(" ");
        return {
            usuarioId: r.usuarioId,
            nombreCompleto,
            correo: r.correo,
            celular: r.celular || r.telefono || null
        };
    }
    constructor(db){
        this.db = db;
    }
};
NotificacionesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], NotificacionesRepository);

//# sourceMappingURL=notificaciones.repository.js.map