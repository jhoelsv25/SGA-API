"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SolicitudesAccesoService", {
    enumerable: true,
    get: function() {
        return SolicitudesAccesoService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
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
let SolicitudesAccesoService = class SolicitudesAccesoService {
    async registrarSolicitud(datos) {
        const existente = await this.repository.findPendiente(datos.personaId, datos.tipo);
        if (existente) {
            return {
                solicitud: existente,
                yaExistia: true
            };
        }
        const solicitud = await this.repository.crear({
            tipo: datos.tipo,
            personaId: datos.personaId,
            usuarioId: datos.usuarioId,
            detalle: datos.detalle ?? null
        });
        await this.notificarAprobadores(solicitud);
        await this.auditService.log({
            accion: "crear",
            tabla: "solicitudes_acceso",
            registroId: solicitud.id,
            usuarioId: datos.usuarioId ?? undefined,
            valorNuevo: {
                tipo: solicitud.tipo,
                personaId: solicitud.personaId
            },
            direccionIp: datos.ip
        });
        return {
            solicitud,
            yaExistia: false
        };
    }
    async listar(query) {
        return this.repository.listar({
            estado: query.estado,
            tipo: query.tipo
        });
    }
    async resolver(id, dto, usuario, ip) {
        const actual = await this.repository.findById(id);
        if (!actual) {
            throw new _common.NotFoundException("La solicitud de acceso no existe.");
        }
        if (actual.estado !== "pendiente") {
            throw new _common.BadRequestException("Esta solicitud ya fue resuelta.");
        }
        const solicitud = await this.repository.resolver(id, {
            estado: dto.estado,
            observacion: dto.observacion?.trim() || null,
            atendidoPorId: usuario.id
        });
        await this.auditService.log({
            accion: "actualizar",
            tabla: "solicitudes_acceso",
            registroId: id,
            usuarioId: usuario.id,
            valorAnterior: {
                estado: actual.estado
            },
            valorNuevo: {
                estado: solicitud.estado,
                observacion: solicitud.observacion
            },
            direccionIp: ip
        });
        return {
            mensaje: dto.estado === "atendida" ? "Solicitud marcada como atendida." : "Solicitud marcada como rechazada.",
            solicitud
        };
    }
    async notificarAprobadores(solicitud) {
        const aprobadores = await this.repository.usuariosAprobadores();
        if (aprobadores.length === 0) return;
        const etiqueta = _constants.ETIQUETA_TIPO_SOLICITUD_ACCESO[solicitud.tipo] ?? solicitud.tipo;
        await Promise.all(aprobadores.map((usuarioId)=>this.notificaciones.enviar({
                usuarioId,
                titulo: `Solicitud de acceso: ${etiqueta}`,
                mensaje: `${solicitud.nombreCompleto} (DNI ${solicitud.documento}) solicitó ${etiqueta.toLowerCase()}.`,
                tipo: "alerta",
                enlaceUrl: "/admin/accesos-credenciales"
            })));
    }
    constructor(repository, notificaciones, auditService){
        this.repository = repository;
        this.notificaciones = notificaciones;
        this.auditService = auditService;
    }
};
SolicitudesAccesoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SolicitudesAccesoRepository === "undefined" ? Object : _repositories.SolicitudesAccesoRepository,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], SolicitudesAccesoService);

//# sourceMappingURL=solicitudes-acceso.service.js.map