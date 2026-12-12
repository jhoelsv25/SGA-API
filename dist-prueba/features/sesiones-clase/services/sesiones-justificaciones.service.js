"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesJustificacionesService", {
    enumerable: true,
    get: function() {
        return SesionesJustificacionesService;
    }
});
const _catalogosservice = require("../../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _constants = require("../../../common/constants");
const _auditservice = require("../../../common/services/audit.service");
const _dateutil = require("../../../common/utils/date.util");
const _utils = require("../../marcaciones/utils");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants1 = require("../constants");
const _repositories = require("../repositories");
const _utils1 = require("../utils");
const _archivojustificacionutil = require("../utils/archivo-justificacion.util");
const _sesionescontextohelper = require("./sesiones-contexto.helper");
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
let SesionesJustificacionesService = class SesionesJustificacionesService {
    async avisarSolicitudesVencidas() {
        if (!this.notificacionesService) return 0;
        const vencidas = await this.justificacionesSolicitadas({
            vencidas: "true"
        });
        if (vencidas.length === 0) return 0;
        const aprobadores = [
            ...new Set(await this.repository.usuariosConRol(_constants1.ROLES_APROBADOR_JUSTIFICACION))
        ];
        let avisadas = 0;
        for (const s of vencidas){
            const clave = `justificacion-vencida:${s.id}:${s.justificacion?.solicitadaEn ?? ""}`;
            if (!await this.repository.registrarAlertaEnviada(clave)) continue;
            const [, mes, dia] = s.fecha.split("-");
            const mensaje = (0, _constants1.mensajeSolicitudVencida)((0, _utils1.apellidoDeNombre)(s.docenteNombre), s.cursoNombre, s.seccionNombre, `${dia}/${mes}`, s.antiguedadDias);
            for (const usuarioId of aprobadores){
                await this.notificacionesService.enviar({
                    usuarioId,
                    titulo: "Justificación sin respuesta",
                    mensaje,
                    tipo: "alerta",
                    enlaceUrl: _constants.MENU_JUSTIFICACIONES_SESION,
                    sesionClaseId: s.id
                });
            }
            avisadas += 1;
        }
        return avisadas;
    }
    async justificacionesSolicitadas(filtros = {}) {
        const solicitadas = await this.repository.justificacionesPorEstado("solicitada");
        const conAntiguedad = await this.conAntiguedad(solicitadas);
        const soloVencidas = filtros.vencidas === "true";
        return conAntiguedad.filter((s)=>!filtros.motivo || s.justificacion?.motivoCodigo === filtros.motivo).filter((s)=>!soloVencidas || s.vencida).sort((a, b)=>b.antiguedadDias - a.antiguedadDias);
    }
    async detalleSolicitud(sesionId) {
        const sesion = await this.requireJustificacionSolicitada(sesionId);
        const [solicitud] = await this.conAntiguedad([
            sesion
        ]);
        return {
            solicitud,
            permisosPersonales: await this.contadorPermisos(sesion)
        };
    }
    async historialJustificaciones(filtros = {}) {
        return this.repository.historialJustificaciones(filtros);
    }
    async motivosJustificacion() {
        const conDocumento = await this.motivosConDocumento();
        const motivos = await this.catalogos.valores("motivo_justificacion");
        return motivos.map((m)=>({
                codigo: m.codigo,
                etiqueta: m.nombre,
                disponible: m.disponible,
                requiereDocumento: conDocumento.has(m.codigo),
                requiereObservacion: m.codigo === _constants1.MOTIVO_OTRO,
                aviso: _constants1.MOTIVOS_CON_AVISO_NORMA.includes(m.codigo) ? _constants1.MENSAJES_SESION.AVISO_NORMA : null
            }));
    }
    async aprobarJustificacion(sesionId, actorId, ip, dto = {}, actorRol = null) {
        const sesion = await this.requireJustificacionSolicitada(sesionId);
        await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
        const superaTope = await this.superaTopePermisos(sesion);
        if (superaTope && !dto.confirmarTope) {
            throw new _common.ConflictException({
                message: (0, _constants1.mensajeTopePermisosSuperado)(superaTope.tope),
                requiereConfirmacion: true
            });
        }
        await this.repository.resolverJustificacion(sesionId, "aprobada", actorId, null, actorRol);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesionId,
            valorAnterior: {
                estado: sesion.estado,
                justificacion: "solicitada"
            },
            valorNuevo: {
                estado: "justificada",
                justificacion: "aprobada",
                ...superaTope ? {
                    topePermisosSuperado: true,
                    tope: superaTope.tope
                } : {}
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants1.MENSAJES_SESION.JUSTIFICACION_APROBADA,
            sesion: await this.ctx.requireSesion(sesionId)
        };
    }
    async rechazarJustificacion(sesionId, dto, actorId, ip, actorRol = null) {
        const comentario = dto.comentario?.trim();
        if (!comentario) throw new _common.BadRequestException(_constants1.MENSAJES_SESION.RECHAZO_SIN_COMENTARIO);
        const sesion = await this.requireJustificacionSolicitada(sesionId);
        await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
        await this.repository.resolverJustificacion(sesionId, "rechazada", actorId, comentario, actorRol);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesionId,
            valorAnterior: {
                justificacion: "solicitada"
            },
            valorNuevo: {
                justificacion: "rechazada",
                comentario
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants1.MENSAJES_SESION.JUSTIFICACION_RECHAZADA,
            sesion: await this.ctx.requireSesion(sesionId)
        };
    }
    async solicitarJustificacion(sesionId, dto, usuario, ip, archivo) {
        if (!dto.motivo) throw new _common.BadRequestException(_constants1.MENSAJES_SESION.JUSTIFICACION_SIN_MOTIVO);
        const catalogo = await this.catalogos.exigirDisponible("motivo_justificacion", dto.motivo);
        if (!catalogo) throw new _common.BadRequestException(_constants1.MENSAJES_SESION.JUSTIFICACION_SIN_MOTIVO);
        const documentoUrl = dto.documentoUrl?.trim() || null;
        const observacion = dto.observacion?.trim() || null;
        if (catalogo.codigo === _constants1.MOTIVO_OTRO && !observacion) {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.JUSTIFICACION_SIN_OBSERVACION);
        }
        const adjunto = archivo ? (0, _archivojustificacionutil.prepararArchivoJustificacion)(archivo) : null;
        if (!documentoUrl && !adjunto && (await this.motivosConDocumento()).has(catalogo.codigo)) {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.JUSTIFICACION_SIN_DOCUMENTO);
        }
        const motivo = catalogo.codigo === _constants1.MOTIVO_OTRO ? observacion : catalogo.nombre;
        const docenteId = await this.ctx.docenteDelUsuario(usuario);
        const sesion = await this.ctx.requireSesion(sesionId);
        if (sesion.docenteId !== docenteId) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_SESION.SESION_NO_ES_SUYA);
        }
        await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
        if (sesion.estado !== "no_cumplida") {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.SOLO_NO_CUMPLIDA);
        }
        if (sesion.justificacion?.estado === "solicitada") {
            throw new _common.ConflictException(_constants1.MENSAJES_SESION.JUSTIFICACION_EN_CURSO);
        }
        const archivoUrl = adjunto?.url ?? null;
        // El archivo se escribe recién cuando la solicitud pasó todas las validaciones
        if (adjunto) await (0, _archivojustificacionutil.guardarArchivoJustificacion)(adjunto);
        try {
            await this.repository.solicitarJustificacion(sesionId, {
                motivoCodigo: catalogo.codigo,
                motivo,
                documentoUrl,
                archivoUrl
            });
        } catch (error) {
            if (adjunto) await (0, _archivojustificacionutil.borrarArchivoJustificacion)(adjunto);
            throw error;
        }
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesionId,
            valorNuevo: {
                justificacion: "solicitada",
                motivoCodigo: catalogo.codigo,
                motivo,
                documentoUrl,
                archivoUrl
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants1.MENSAJES_SESION.JUSTIFICACION_ENVIADA,
            sesion: await this.ctx.requireSesion(sesionId)
        };
    }
    async conAntiguedad(sesiones) {
        if (sesiones.length === 0) return [];
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        // Se guarda en UTC: de noche, su fecha sin convertir sería la del día siguiente
        const desdes = sesiones.map((s)=>{
            const pedida = s.justificacion?.solicitadaEn;
            return pedida ? (0, _dateutil.diaDelColegioDesdeUtc)(pedida) : hoy;
        });
        const masAntigua = desdes.reduce((a, b)=>a < b ? a : b);
        const sinClases = new Set(await this.repository.diasSinClases(masAntigua, hoy));
        const { avisoDias } = await this.variablesJustificacion();
        return sesiones.map((s, i)=>{
            const antiguedadDias = (0, _utils1.diasHabilesTranscurridos)(desdes[i], hoy, sinClases);
            return {
                ...s,
                antiguedadDias,
                vencida: antiguedadDias > avisoDias
            };
        });
    }
    async contadorPermisos(sesion) {
        if (sesion.justificacion?.motivoCodigo !== _constants1.MOTIVO_PERMISO_PERSONAL) return null;
        const { permisosMax } = await this.variablesJustificacion();
        const usados = (await this.repository.diasPermisoPersonal(sesion.docenteId, sesion.fecha)).length;
        return {
            usados,
            tope: permisosMax,
            mensaje: (0, _constants1.mensajeContadorPermisos)(usados, permisosMax)
        };
    }
    async superaTopePermisos(sesion) {
        if (sesion.justificacion?.motivoCodigo !== _constants1.MOTIVO_PERMISO_PERSONAL) return null;
        const { permisosMax } = await this.variablesJustificacion();
        const dias = await this.repository.diasPermisoPersonal(sesion.docenteId, sesion.fecha);
        const total = dias.includes(sesion.fecha) ? dias.length : dias.length + 1;
        return total > permisosMax ? {
            tope: permisosMax
        } : null;
    }
    async motivosConDocumento() {
        const { motivosConDocumento } = await this.variablesJustificacion();
        return motivosConDocumento;
    }
    async variablesJustificacion() {
        const valores = await this.repository.valoresVariables(Object.values(_constants1.VARIABLES_JUSTIFICACION));
        const leer = (codigo)=>{
            const valor = valores.get(codigo);
            if (valor === undefined) {
                throw new _common.InternalServerErrorException(_constants1.MENSAJES_SESION.VARIABLE_FALTANTE(codigo));
            }
            return valor;
        };
        const entero = (codigo)=>{
            const n = Number.parseInt(leer(codigo), 10);
            if (Number.isNaN(n) || n < 0) {
                throw new _common.InternalServerErrorException(_constants1.MENSAJES_SESION.VARIABLE_FALTANTE(codigo));
            }
            return n;
        };
        return {
            avisoDias: entero(_constants1.VARIABLES_JUSTIFICACION.AVISO_DIAS),
            permisosMax: entero(_constants1.VARIABLES_JUSTIFICACION.PERMISOS_MAX_ANIO),
            motivosConDocumento: new Set(leer(_constants1.VARIABLES_JUSTIFICACION.MOTIVOS_CON_DOCUMENTO).split(",").map((m)=>m.trim()).filter(Boolean))
        };
    }
    async requireJustificacionSolicitada(sesionId) {
        const sesion = await this.ctx.requireSesion(sesionId);
        if (sesion.justificacion?.estado !== "solicitada") {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.SIN_JUSTIFICACION_SOLICITADA);
        }
        return sesion;
    }
    constructor(repository, auditService, ctx, catalogos, notificacionesService){
        this.repository = repository;
        this.auditService = auditService;
        this.ctx = ctx;
        this.catalogos = catalogos;
        this.notificacionesService = notificacionesService;
    }
};
SesionesJustificacionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _sesionescontextohelper.SesionesContextoHelper === "undefined" ? Object : _sesionescontextohelper.SesionesContextoHelper,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], SesionesJustificacionesService);

//# sourceMappingURL=sesiones-justificaciones.service.js.map