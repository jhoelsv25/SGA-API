"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ComunicadosService", {
    enumerable: true,
    get: function() {
        return ComunicadosService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _comunicadosrepository = require("../repositories/comunicados.repository");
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
/** Roles (en minúsculas) que publican con alcance de todo el colegio (RF-019). */ const ROLES_PUBLICAN_A_TODO_EL_COLEGIO = [
    "admin",
    "administrador",
    "director",
    "subdirector",
    "secretaria"
];
let ComunicadosService = class ComunicadosService {
    async listar(user, query) {
        return this.repository.findByQuery(user.id, query);
    }
    async obtenerPorId(id, user) {
        const comunicado = await this.repository.findById(id);
        if (!comunicado) {
            throw new _common.NotFoundException("El comunicado solicitado no existe.");
        }
        // Registro automático de lectura si el usuario actual es un destinatario
        if (comunicado.autorId !== user.id) {
            await this.repository.marcarLectura(id, user.id);
        }
        return {
            ...comunicado,
            leidoPorMi: true
        };
    }
    async crear(dto, user, ip) {
        // 1. Validaciones de alcance del rol
        await this.validarAlcanceRol(user, dto.seccionId, dto.gradoId);
        // 2. Validación de vencimiento
        if (dto.venceEn) {
            const fechaVence = new Date(dto.venceEn);
            if (fechaVence <= new Date()) {
                throw new _common.BadRequestException("La fecha de vencimiento debe ser posterior a la publicación.");
            }
        }
        const publicarInmediatamente = Boolean(dto.publicar);
        const ahoraIso = new Date().toISOString();
        // 3. Si se publica de inmediato, validar que existan destinatarios
        let destinatarios = [];
        if (publicarInmediatamente) {
            destinatarios = await this.repository.findDestinatarios(dto.dirigidoA, dto.gradoId, dto.seccionId);
            if (destinatarios.length === 0) {
                throw new _common.BadRequestException("No hay destinatarios para el público y alcance elegidos.");
            }
        }
        // 4. Inserción en base de datos
        const inserted = await this.repository.insert({
            autorId: user.id,
            titulo: dto.titulo.trim(),
            contenido: dto.contenido.trim(),
            dirigidoA: dto.dirigidoA,
            gradoId: dto.gradoId,
            seccionId: dto.seccionId,
            prioridad: dto.prioridad || "normal",
            estado: publicarInmediatamente ? "publicado" : "borrador",
            adjuntoUrl: dto.adjuntoUrl,
            publicadoEn: publicarInmediatamente ? ahoraIso : null,
            venceEn: dto.venceEn
        });
        // 5. Si se publicó, notificar a los destinatarios enlazados
        if (publicarInmediatamente) {
            await this.despacharNotificaciones(inserted.id, dto.titulo.trim(), dto.contenido.trim(), dto.prioridad || "normal", destinatarios.map((d)=>d.usuarioId));
        }
        // 6. Auditoría inmutable
        await this.auditService.log({
            usuarioId: user.id,
            accion: "crear",
            tabla: "comunicados",
            registroId: inserted.id,
            valorNuevo: {
                titulo: dto.titulo,
                estado: publicarInmediatamente ? "publicado" : "borrador",
                dirigidoA: dto.dirigidoA,
                destinatariosCount: destinatarios.length
            },
            direccionIp: ip
        });
        const message = publicarInmediatamente ? `Comunicado publicado para ${destinatarios.length} destinatarios.` : "Borrador de comunicado guardado con éxito.";
        return {
            id: inserted.id,
            message
        };
    }
    async publicar(id, user, ip) {
        const comunicado = await this.repository.findById(id);
        if (!comunicado) {
            throw new _common.NotFoundException("El comunicado solicitado no existe.");
        }
        if (comunicado.estado === "publicado") {
            throw new _common.BadRequestException("Un comunicado publicado no se puede editar. Archívelo y publique uno nuevo.");
        }
        if (comunicado.autorId !== user.id) {
            throw new _common.ForbiddenException("Solo el autor puede publicar este comunicado.");
        }
        // Validar alcance
        await this.validarAlcanceRol(user, comunicado.seccionId || undefined, comunicado.gradoId || undefined);
        // Calcular destinatarios
        const destinatarios = await this.repository.findDestinatarios(comunicado.dirigidoA, comunicado.gradoId, comunicado.seccionId);
        if (destinatarios.length === 0) {
            throw new _common.BadRequestException("No hay destinatarios para el público y alcance elegidos.");
        }
        const ahoraIso = new Date().toISOString();
        await this.repository.updateEstado(id, "publicado", ahoraIso);
        // Despachar notificaciones a los destinatarios
        await this.despacharNotificaciones(id, comunicado.titulo, comunicado.contenido, comunicado.prioridad, destinatarios.map((d)=>d.usuarioId));
        // Auditoría
        await this.auditService.log({
            usuarioId: user.id,
            accion: "actualizar",
            tabla: "comunicados",
            registroId: id,
            valorAnterior: {
                estado: comunicado.estado
            },
            valorNuevo: {
                estado: "publicado",
                publicadoEn: ahoraIso,
                destinatariosCount: destinatarios.length
            },
            direccionIp: ip
        });
        return {
            id,
            message: `Comunicado publicado para ${destinatarios.length} destinatarios.`
        };
    }
    async archivar(id, user, ip) {
        const comunicado = await this.repository.findById(id);
        if (!comunicado) {
            throw new _common.NotFoundException("El comunicado solicitado no existe.");
        }
        if (comunicado.autorId !== user.id) {
            throw new _common.ForbiddenException("Solo el autor puede archivar este comunicado.");
        }
        await this.repository.updateEstado(id, "archivado");
        await this.auditService.log({
            usuarioId: user.id,
            accion: "actualizar",
            tabla: "comunicados",
            registroId: id,
            valorAnterior: {
                estado: comunicado.estado
            },
            valorNuevo: {
                estado: "archivado"
            },
            direccionIp: ip
        });
        return {
            id,
            message: "Comunicado archivado exitosamente."
        };
    }
    async obtenerAvanceLectura(id, user) {
        const comunicado = await this.repository.findById(id);
        if (!comunicado) {
            throw new _common.NotFoundException("El comunicado no existe.");
        }
        if (comunicado.autorId !== user.id) {
            throw new _common.ForbiddenException("Solo el autor puede consultar el avance de lecturas de este comunicado.");
        }
        const avance = await this.repository.obtenerAvanceLectura(id);
        if (!avance) {
            throw new _common.NotFoundException("No se encontró información de lectura.");
        }
        return avance;
    }
    async validarAlcanceRol(user, seccionId, gradoId) {
        const rol = (user.rol || "").toLowerCase();
        if (ROLES_PUBLICAN_A_TODO_EL_COLEGIO.includes(rol)) return;
        // Si es docente / tutor con alcance de tutoría:
        if (rol === "docente" || rol.includes("tutor")) {
            if (!seccionId || gradoId) {
                throw new _common.ForbiddenException("Solo puede enviar comunicados a su sección.");
            }
            const esTutor = await this.repository.esTutorDeSeccion(user.id, seccionId);
            if (!esTutor) {
                throw new _common.ForbiddenException("Solo puede enviar comunicados a su sección.");
            }
            return;
        }
        throw new _common.ForbiddenException("No tiene permisos para emitir comunicados.");
    }
    async despacharNotificaciones(comunicadoId, titulo, contenido, prioridad, destinatarioUserIds) {
        const tipo = prioridad === "urgente" ? "alerta" : "informacion";
        const snippet = contenido.length > 140 ? `${contenido.substring(0, 137)}...` : contenido;
        // 1. Inserción en base de datos vinculada al comunicado
        await this.repository.registrarNotificacionesComunicado(comunicadoId, titulo, snippet, tipo, destinatarioUserIds);
        // 2. Despacho por BullMQ / notificación interna
        for (const userId of destinatarioUserIds){
            await this.notificacionesService.enviar({
                usuarioId: userId,
                titulo,
                mensaje: snippet,
                tipo,
                comunicadoId,
                enlaceUrl: `/admin/comunicados?id=${comunicadoId}`,
                canales: [
                    "in_app"
                ]
            }).catch(()=>undefined);
        }
    }
    constructor(repository, auditService, notificacionesService){
        this.repository = repository;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
    }
};
ComunicadosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _comunicadosrepository.ComunicadosRepository === "undefined" ? Object : _comunicadosrepository.ComunicadosRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], ComunicadosService);

//# sourceMappingURL=comunicados.service.js.map