"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaSolicitudesService", {
    enumerable: true,
    get: function() {
        return AulaSolicitudesService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _utils = require("../../marcaciones/utils");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils1 = require("../utils");
const _aulacontextohelper = require("./aula-contexto.helper");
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
let AulaSolicitudesService = class AulaSolicitudesService {
    async solicitarCambioFecha(materialId, dto, usuario, ip) {
        const material = await this.ctx.requerirMaterial(materialId);
        const curso = await this.ctx.requerirCurso(material.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (!material.esPlanificado || !material.fechaProgramada) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.SOLO_PLANIFICADOS);
        }
        const periodo = await this.ctx.periodoDeMaterial(material);
        this.ctx.exigirBimestreAbierto(periodo);
        const motivo = dto.motivo?.trim();
        if (!motivo) throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.MOTIVO_REQUERIDO);
        const dias = await this.ctx.diasPlanificacion();
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        if (!material.fechaCongelada && (0, _utils1.estaEnVentana)(hoy, periodo.fechaInicio, dias)) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FECHA_NO_CONGELADA);
        }
        this.ctx.exigirDentroDelBimestre(dto.fechaSolicitada, periodo);
        if (await this.repository.findSolicitudAbierta(materialId)) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.SOLICITUD_REPETIDA);
        }
        const solicitud = await this.repository.crearSolicitud({
            materialId,
            fechaAnterior: material.fechaProgramada,
            fechaSolicitada: dto.fechaSolicitada,
            motivo,
            solicitadoPorId: usuario.id
        });
        await this.ctx.auditar("crear", "material_cambios_fecha", solicitud.id, usuario.id, null, {
            materialId,
            fechaAnterior: material.fechaProgramada,
            fechaSolicitada: dto.fechaSolicitada,
            motivo
        }, ip);
        const destinatarios = await this.repository.usuariosConRol(_constants.ROLES_NOTIFICADOS_SOLICITUD);
        await Promise.all(destinatarios.map((usuarioId)=>this.notificaciones.enviar({
                usuarioId,
                titulo: "Solicitud de cambio de fecha",
                mensaje: `${curso.cursoNombre} ${curso.seccionNombre}: solicitan mover «${material.titulo}» al ${(0, _utils1.formatearFecha)(dto.fechaSolicitada)}.`,
                tipo: "recordatorio",
                enlaceUrl: "/admin/solicitudes-cambio-fecha"
            })));
        return {
            mensaje: _constants.MENSAJES_AULA_VIRTUAL.SOLICITUD_ENVIADA,
            id: solicitud.id
        };
    }
    /** Seguimiento: todas las del año, o un estado si se pide. Docente: las suyas. */ async listarSolicitudes(usuario, estado) {
        const anioAcademicoId = await this.ctx.anioDeTrabajo();
        const filas = this.ctx.esRolDeSeguimiento(usuario) ? await this.repository.listarSolicitudes({
            estado,
            anioAcademicoId
        }) : await this.repository.listarSolicitudes({
            estado,
            anioAcademicoId,
            solicitadoPorId: usuario.id
        });
        const puedeResolver = await this.puedeResolver(usuario);
        return filas.map((fila)=>this.armarSolicitud(fila, puedeResolver));
    }
    async aprobarSolicitud(solicitudId, dto, usuario, ip) {
        await this.exigirPermisoDeResolver(usuario);
        const solicitud = await this.requerirSolicitudAbierta(solicitudId);
        await this.exigirBimestreAbiertoDeMaterial(solicitud.materialId);
        const respuesta = dto.respuesta?.trim() || null;
        await this.repository.aprobarSolicitud(solicitudId, usuario.id, respuesta);
        await this.ctx.auditar("actualizar", "material_cambios_fecha", solicitudId, usuario.id, {
            estado: "solicitada",
            fechaProgramada: solicitud.fechaAnterior
        }, {
            estado: "aprobada",
            fechaProgramada: solicitud.fechaSolicitada,
            respuesta
        }, ip);
        await this.notificaciones.enviar({
            usuarioId: solicitud.solicitadoPorId,
            titulo: "Cambio de fecha aprobado",
            mensaje: `«${solicitud.materialTitulo}» ahora tiene fecha programada ${(0, _utils1.formatearFecha)(solicitud.fechaSolicitada)}.`,
            tipo: "informacion",
            enlaceUrl: `/admin/aula-virtual/${solicitud.cursoSeccionId}`
        });
        return {
            mensaje: "Solicitud aprobada. El material tiene la nueva fecha programada."
        };
    }
    async rechazarSolicitud(solicitudId, dto, usuario, ip) {
        await this.exigirPermisoDeResolver(usuario);
        const respuesta = dto.respuesta?.trim();
        if (!respuesta) throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.RESPUESTA_REQUERIDA);
        const solicitud = await this.requerirSolicitudAbierta(solicitudId);
        await this.repository.rechazarSolicitud(solicitudId, usuario.id, respuesta);
        await this.ctx.auditar("actualizar", "material_cambios_fecha", solicitudId, usuario.id, {
            estado: "solicitada"
        }, {
            estado: "rechazada",
            respuesta
        }, ip);
        await this.notificaciones.enviar({
            usuarioId: solicitud.solicitadoPorId,
            titulo: "Cambio de fecha rechazado",
            mensaje: `«${solicitud.materialTitulo}» conserva su fecha. Respuesta: ${respuesta}`,
            tipo: "alerta",
            enlaceUrl: `/admin/aula-virtual/${solicitud.cursoSeccionId}`
        });
        return {
            mensaje: "Solicitud rechazada. El docente fue notificado."
        };
    }
    async seguimiento(periodoId, hoyInyectado) {
        const periodo = periodoId ? await this.ctx.requerirPeriodo(periodoId) : await this.ctx.periodoEnCursoDelAnio();
        const hoy = hoyInyectado ?? (0, _utils.ahoraEnColegio)().fecha;
        const filas = await this.repository.seguimiento(periodo.id, hoy);
        const salida = filas.map((fila)=>({
                ...fila,
                porcentajeATiempo: (0, _utils1.porcentajeATiempo)(fila.aTiempo, fila.planificados)
            }));
        const suma = (clave)=>salida.reduce((total, fila)=>total + fila[clave], 0);
        return {
            periodoId: periodo.id,
            periodoNombre: periodo.nombre,
            filas: salida,
            totales: {
                planificados: suma("planificados"),
                aTiempo: suma("aTiempo"),
                fueraDePlazo: suma("fueraDePlazo"),
                noPublicados: suma("noPublicados"),
                porcentajeATiempo: (0, _utils1.porcentajeATiempo)(suma("aTiempo"), suma("planificados")),
                solicitudesPendientes: suma("solicitudesPendientes")
            }
        };
    }
    async puedeResolver(usuario) {
        if (usuario.role === _constants.ROL_ADMINISTRADOR) return true;
        const configurado = await this.repository.valorDeVariable(_constants.VARIABLE_ROLES_APRUEBAN_FECHA);
        const roles = configurado ? configurado.split(",").map((rol)=>rol.trim()) : [
            ..._constants.ROLES_APRUEBAN_FECHA_DEFECTO
        ];
        return roles.includes(usuario.role);
    }
    async exigirPermisoDeResolver(usuario) {
        if (!await this.puedeResolver(usuario)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_PERMISO_RESOLVER);
        }
    }
    async requerirSolicitudAbierta(solicitudId) {
        const solicitud = await this.repository.findSolicitud(solicitudId);
        if (!solicitud) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.SOLICITUD_NO_ENCONTRADA);
        if (solicitud.estado !== "solicitada") {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.SOLICITUD_RESUELTA);
        }
        return solicitud;
    }
    async exigirBimestreAbiertoDeMaterial(materialId) {
        const material = await this.ctx.requerirMaterial(materialId);
        this.ctx.exigirBimestreAbierto(await this.ctx.periodoDeMaterial(material));
    }
    armarSolicitud(fila, puedeResolver) {
        return {
            puedeResolver: puedeResolver && fila.estado === "solicitada",
            id: fila.id,
            materialId: fila.materialId,
            materialTitulo: fila.materialTitulo,
            cursoNombre: fila.cursoNombre,
            seccionNombre: fila.seccionNombre,
            docenteNombre: fila.docenteNombre,
            fechaAnterior: fila.fechaAnterior,
            fechaSolicitada: fila.fechaSolicitada,
            motivo: fila.motivo,
            estado: fila.estado,
            solicitadoEn: fila.solicitadoEn,
            resueltoEn: fila.resueltoEn,
            respuesta: fila.respuesta
        };
    }
    constructor(repository, aniosService, anioLectivoCls, notificaciones, auditService, contexto){
        this.repository = repository;
        this.notificaciones = notificaciones;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaSolicitudesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aulacontextohelper.AulaContextoHelper === "undefined" ? Object : _aulacontextohelper.AulaContextoHelper
    ])
], AulaSolicitudesService);

//# sourceMappingURL=aula-solicitudes.service.js.map