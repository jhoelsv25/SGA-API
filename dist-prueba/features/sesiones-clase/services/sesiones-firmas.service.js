"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesFirmasService", {
    enumerable: true,
    get: function() {
        return SesionesFirmasService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _cacheservice = require("../../../core/cache/cache.service");
const _equiposservice = require("../../equipos/equipos.service");
const _marcacionesservice = require("../../marcaciones/services/marcaciones.service");
const _utils = require("../../marcaciones/utils");
const _planificacionsesionesservice = require("../../planificacion-sesiones/services/planificacion-sesiones.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils1 = require("../utils");
const _sesionescicloservice = require("./sesiones-ciclo.service");
const _sesionescontextohelper = require("./sesiones-contexto.helper");
const _sesionesiaservice = require("./sesiones-ia.service");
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
let SesionesFirmasService = class SesionesFirmasService {
    async sesionesEnKiosko(token, dto) {
        const docente = await this.identificarEnKiosko(token, dto);
        const { fecha, hora } = (0, _utils.ahoraEnColegio)();
        await this.cicloSvc.asegurarGeneracion(fecha);
        const sesiones = await this.repository.sesionesDeDocente(docente.docenteId, fecha, fecha);
        const { minutosAntes } = await this.ctx.configuracion();
        return {
            docenteNombre: docente.nombre,
            sesiones,
            destacadaId: (0, _utils1.elegirDestacada)(sesiones, hora, minutosAntes),
            ...sesiones.length === 0 ? {
                mensaje: _constants.MENSAJES_SESION.SIN_SESIONES_HOY
            } : {}
        };
    }
    async firmarIngreso(token, sesionId, dto, ip) {
        const docente = await this.identificarEnKiosko(token, dto);
        return this.ejecutarFirmaIngreso({
            sesionId,
            docenteId: docente.docenteId,
            temaRaw: dto.tema,
            equipoId: docente.equipoId,
            equipoCodigo: docente.equipoCodigo,
            canal: "kiosko",
            ip
        });
    }
    async firmarSalida(token, sesionId, dto, ip) {
        const docente = await this.identificarEnKiosko(token, dto);
        return this.ejecutarFirmaSalida({
            sesionId,
            docenteId: docente.docenteId,
            equipoId: docente.equipoId,
            equipoCodigo: docente.equipoCodigo,
            canal: "kiosko",
            ip
        });
    }
    async miJornadaHoy(usuario) {
        const docenteId = await this.ctx.docenteDelUsuario(usuario);
        const { fecha, hora } = (0, _utils.ahoraEnColegio)();
        await this.cicloSvc.asegurarGeneracion(fecha);
        const sesiones = await this.repository.sesionesDeDocente(docenteId, fecha, fecha);
        const claveTemas = `sesiones:ultimos-temas:${docenteId}:${fecha}`;
        const temasEnCache = await this.cacheService?.get(claveTemas);
        const temasRecientes = temasEnCache ?? await this.repository.ultimosTemasDocente(docenteId, fecha);
        if (!temasEnCache && temasRecientes.length > 0) {
            await this.cacheService?.set(claveTemas, temasRecientes, 3600);
        }
        const { minutosAntes } = await this.ctx.configuracion();
        const firmaWebHabilitada = await this.ctx.firmaWebHabilitada();
        return {
            fecha,
            docenteNombre: sesiones[0]?.docenteNombre ?? usuario.username,
            destacadaId: (0, _utils1.elegirDestacada)(sesiones, hora, minutosAntes),
            minutosAntes,
            firmaWebHabilitada,
            sesiones,
            temasRecientes
        };
    }
    async firmarIngresoWeb(sesionId, dto, usuario, ip) {
        if (usuario.impersonatedBy) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.FIRMA_BLOQUEADA_SIMULACION);
        }
        if (!await this.ctx.firmaWebHabilitada()) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.FIRMA_WEB_DESHABILITADA);
        }
        const docenteId = await this.ctx.docenteDelUsuario(usuario);
        const respuesta = await this.ejecutarFirmaIngreso({
            sesionId,
            docenteId,
            temaRaw: dto.tema,
            equipoId: null,
            actorId: usuario.id,
            canal: "web",
            ip
        });
        if (dto.crearEnAulaVirtual) {
            const aulaVirtualCreada = await this.iaSvc.crearBorradorEnAulaVirtual(respuesta.sesion, dto.tema.trim(), usuario, ip);
            return {
                ...respuesta,
                aulaVirtualCreada
            };
        }
        return respuesta;
    }
    async firmarSalidaWeb(sesionId, usuario, ip) {
        if (usuario.impersonatedBy) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.FIRMA_BLOQUEADA_SIMULACION);
        }
        if (!await this.ctx.firmaWebHabilitada()) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.FIRMA_WEB_DESHABILITADA);
        }
        const docenteId = await this.ctx.docenteDelUsuario(usuario);
        return this.ejecutarFirmaSalida({
            sesionId,
            docenteId,
            equipoId: null,
            actorId: usuario.id,
            canal: "web",
            ip
        });
    }
    async contingenciaDisponible(usuario) {
        const roles = await this.ctx.rolesContingencia();
        return {
            habilitada: !usuario.impersonatedBy && roles.includes(usuario.role)
        };
    }
    /** Si el rol activo corrige el tema de sesiones terminadas (`sesion.roles_edicion_tema_cerrado`). */ async edicionTemaDisponible(usuario) {
        const roles = await this.ctx.rolesEdicionTema();
        return {
            habilitada: !usuario.impersonatedBy && roles.includes(usuario.role)
        };
    }
    /**
   * RF-011 V6: el encargado firma por el docente cuando el kiosko no funciona. Rigen la misma
   * ventana y la misma hora del servidor que en el kiosko; queda el motivo en la bitácora.
   */ async firmarPorContingencia(sesionId, dto, usuario, ip) {
        if (usuario.impersonatedBy) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.FIRMA_BLOQUEADA_SIMULACION);
        }
        if (!(await this.contingenciaDisponible(usuario)).habilitada) {
            throw new _common.ForbiddenException(_constants.MENSAJES_CONTINGENCIA.SIN_PERMISO);
        }
        const motivo = dto.motivo?.trim();
        if (!motivo) throw new _common.BadRequestException(_constants.MENSAJES_CONTINGENCIA.FALTA_MOTIVO);
        const sesion = await this.ctx.requireSesion(sesionId);
        if (sesion.fecha !== (0, _utils.ahoraEnColegio)().fecha) {
            throw new _common.BadRequestException(_constants.MENSAJES_SESION.SESION_TERMINADA);
        }
        const firma = {
            sesionId,
            docenteId: sesion.docenteId,
            equipoId: null,
            actorId: usuario.id,
            canal: "contingencia",
            motivo,
            ip
        };
        return dto.tipo === "ingreso" ? this.ejecutarFirmaIngreso({
            ...firma,
            temaRaw: dto.tema
        }) : this.ejecutarFirmaSalida(firma);
    }
    /** RF-011 V8: sesiones que quedaron sin firma de salida en el año en curso. */ async sesionesSinSalida() {
        const anioId = await this.cicloSvc.anioVigenteId();
        return anioId ? this.repository.sesionesSinSalida(anioId) : [];
    }
    /**
   * RF-011 V8: Dirección registra la hora real en que salió el docente. Hasta entonces la sesión
   * cuenta como perdida; con la hora se vuelven a calcular los minutos.
   */ async registrarSalidaReal(sesionId, dto, usuario, ip) {
        if (usuario.impersonatedBy) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.FIRMA_BLOQUEADA_SIMULACION);
        }
        const sustento = dto.sustento?.trim();
        if (!sustento) throw new _common.BadRequestException(_constants.MENSAJES_SALIDA_REAL.FALTA_SUSTENTO);
        const sesion = await this.ctx.requireSesion(sesionId);
        await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
        const sinSalida = sesion.salidaAutomatica || !sesion.horaSalida;
        if (sesion.estado !== "parcial" || !sesion.horaIngreso || !sinSalida) {
            throw new _common.ConflictException(_constants.MENSAJES_SALIDA_REAL.NO_APLICA);
        }
        if (dto.hora < sesion.horaIngreso) {
            throw new _common.BadRequestException(_constants.MENSAJES_SALIDA_REAL.horaAnterior(sesion.horaIngreso));
        }
        const ahora = (0, _utils.ahoraEnColegio)();
        if (sesion.fecha === ahora.fecha && dto.hora > (0, _utils.horaCorta)(ahora.hora)) {
            throw new _common.BadRequestException(_constants.MENSAJES_SALIDA_REAL.HORA_FUTURA);
        }
        const { toleranciaSalida } = await this.ctx.configuracion();
        const minutosPerdidos = (0, _utils1.minutosPerdidosAlSalir)({
            horaInicio: sesion.horaInicio,
            horaFin: sesion.horaFin,
            horaSalida: dto.hora,
            minutosRetraso: sesion.minutosRetraso,
            toleranciaSalida
        });
        const estado = minutosPerdidos === 0 ? "cumplida" : "parcial";
        const registrada = await this.repository.registrarSalidaReal(sesionId, {
            hora: dto.hora,
            minutosPerdidos,
            estado,
            observaciones: `${_constants.PREFIJO_SALIDA_REGISTRADA}${sustento}`
        });
        if (!registrada) throw new _common.ConflictException(_constants.MENSAJES_SALIDA_REAL.NO_APLICA);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesionId,
            valorAnterior: {
                estado: sesion.estado,
                horaSalida: sesion.horaSalida,
                minutosPerdidos: sesion.minutosPerdidos
            },
            valorNuevo: {
                estado,
                horaSalida: dto.hora,
                minutosPerdidos,
                sustento,
                firma: "salida_real"
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants.MENSAJES_SALIDA_REAL.registrada(dto.hora, minutosPerdidos),
            sesion: await this.ctx.requireSesion(sesionId)
        };
    }
    async misSesiones(usuario, query) {
        if (query.hasta < query.desde) {
            throw new _common.BadRequestException(_constants.MENSAJES_SESION.RANGO_INVALIDO);
        }
        const docenteId = await this.ctx.docenteDelUsuario(usuario);
        const { fecha: hoy } = (0, _utils.ahoraEnColegio)();
        if (hoy >= query.desde && hoy <= query.hasta) {
            await this.cicloSvc.asegurarGeneracion(hoy);
        }
        const sesiones = await this.repository.sesionesDeDocente(docenteId, query.desde, query.hasta);
        const cuenta = (estado)=>sesiones.filter((s)=>s.estado === estado).length;
        return {
            sesiones,
            totales: {
                cumplidas: cuenta("cumplida"),
                parciales: cuenta("parcial"),
                noCumplidas: cuenta("no_cumplida"),
                justificadas: cuenta("justificada"),
                pendientes: cuenta("pendiente") + cuenta("en_curso")
            }
        };
    }
    async corregirTema(sesionId, dto, usuario, ip) {
        const tema = dto.tema?.trim();
        if (!tema) throw new _common.BadRequestException(_constants.MENSAJES_SESION.FALTA_TEMA);
        const sesion = await this.ctx.requireSesion(sesionId);
        const rolesAutorizados = await this.ctx.rolesEdicionTema();
        const rolAutorizado = !usuario.impersonatedBy && rolesAutorizados.includes(usuario.role);
        if (rolAutorizado) {
            await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
        } else {
            const docenteId = await this.ctx.docenteDelUsuario(usuario);
            if (sesion.docenteId !== docenteId) {
                throw new _common.ForbiddenException(_constants.MENSAJES_SESION.SESION_NO_ES_SUYA);
            }
            await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
            const { fecha, hora } = (0, _utils.ahoraEnColegio)();
            const terminada = sesion.fecha < fecha || sesion.fecha === fecha && hora > sesion.horaFin;
            if (terminada || sesion.estado !== "pendiente" && sesion.estado !== "en_curso") {
                throw new _common.BadRequestException(_constants.MENSAJES_SESION.TEMA_CERRADO);
            }
        }
        await this.repository.actualizarTema(sesionId, tema);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesionId,
            valorAnterior: {
                tema: sesion.tema
            },
            valorNuevo: {
                tema,
                ...rolAutorizado ? {
                    correccion: "rol_autorizado",
                    rol: usuario.role
                } : {}
            },
            direccionIp: ip
        });
        return this.ctx.requireSesion(sesionId);
    }
    async ejecutarFirmaIngreso(params) {
        const sesion = await this.ctx.sesionDelDocente(params.sesionId, params.docenteId);
        const { fecha, hora } = (0, _utils.ahoraEnColegio)();
        if (sesion.estado !== "pendiente") throw new _common.ConflictException(_constants.MENSAJES_SESION.INGRESO_YA_FIRMADO);
        if (sesion.fecha !== fecha) throw new _common.BadRequestException(_constants.MENSAJES_SESION.SESION_TERMINADA);
        const tema = params.temaRaw?.trim() || await this.planificacionesService?.tituloDeSesion(sesion.id) || "";
        if (!tema) throw new _common.BadRequestException(_constants.MENSAJES_SESION.FALTA_TEMA);
        const config = await this.ctx.configuracion();
        const evaluacion = (0, _utils1.evaluarIngreso)({
            horaInicio: sesion.horaInicio,
            horaFin: sesion.horaFin,
            ahora: hora,
            minutosAntes: config.minutosAntes,
            toleranciaIngreso: config.toleranciaIngreso
        });
        if (evaluacion.tipo === "antes") {
            throw new _common.BadRequestException((0, _constants.mensajeAntesDeVentana)(evaluacion.habilitaA));
        }
        if (evaluacion.tipo === "despues") {
            throw new _common.BadRequestException(_constants.MENSAJES_SESION.SESION_TERMINADA);
        }
        const firmada = await this.repository.firmarIngreso(sesion.id, params.docenteId, {
            hora,
            tema,
            minutosRetraso: evaluacion.minutosRetraso,
            equipoId: params.equipoId,
            equipoCodigo: params.equipoCodigo
        });
        if (!firmada) throw new _common.ConflictException(_constants.MENSAJES_SESION.INGRESO_YA_FIRMADO);
        await this.auditService.log({
            ...params.actorId ? {
                usuarioId: params.actorId
            } : {},
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesion.id,
            valorAnterior: {
                estado: "pendiente"
            },
            valorNuevo: {
                estado: "en_curso",
                firma: "ingreso",
                canal: params.canal,
                ...params.motivo ? {
                    motivo: params.motivo
                } : {},
                hora,
                tema,
                minutosRetraso: evaluacion.minutosRetraso,
                equipoId: params.equipoId,
                equipoCodigo: params.equipoCodigo
            },
            direccionIp: params.ip
        });
        try {
            await this.planificacionesService?.vincularConSesion(sesion.id);
        } catch (error) {
            this.logger.warn(`No se pudo vincular la planificación: ${error.message}`);
        }
        const horaFirma = (0, _utils.horaCorta)(hora);
        return {
            mensaje: evaluacion.minutosRetraso > 0 ? (0, _constants.mensajeIngresoConRetraso)(horaFirma, evaluacion.minutosRetraso) : (0, _constants.mensajeIngreso)(horaFirma, sesion.cursoNombre, sesion.seccionNombre),
            sesion: await this.ctx.requireSesion(sesion.id)
        };
    }
    async ejecutarFirmaSalida(params) {
        const sesion = await this.ctx.sesionDelDocente(params.sesionId, params.docenteId);
        if (sesion.estado === "pendiente") {
            throw new _common.BadRequestException(_constants.MENSAJES_SESION.SALIDA_SIN_INGRESO);
        }
        if (sesion.estado !== "en_curso") {
            throw new _common.ConflictException(_constants.MENSAJES_SESION.SALIDA_YA_FIRMADA);
        }
        const { hora } = (0, _utils.ahoraEnColegio)();
        const { toleranciaSalida } = await this.ctx.configuracion();
        const minutosPerdidos = (0, _utils1.minutosPerdidosAlSalir)({
            horaInicio: sesion.horaInicio,
            horaFin: sesion.horaFin,
            horaSalida: hora,
            minutosRetraso: sesion.minutosRetraso,
            toleranciaSalida
        });
        const estado = minutosPerdidos === 0 ? "cumplida" : "parcial";
        const firmada = await this.repository.firmarSalida(sesion.id, params.docenteId, {
            hora,
            minutosPerdidos,
            estado,
            equipoId: params.equipoId,
            equipoCodigo: params.equipoCodigo
        });
        if (!firmada) throw new _common.ConflictException(_constants.MENSAJES_SESION.SALIDA_YA_FIRMADA);
        await this.auditService.log({
            ...params.actorId ? {
                usuarioId: params.actorId
            } : {},
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesion.id,
            valorAnterior: {
                estado: "en_curso"
            },
            valorNuevo: {
                estado,
                firma: "salida",
                canal: params.canal,
                ...params.motivo ? {
                    motivo: params.motivo
                } : {},
                hora,
                minutosPerdidos,
                equipoId: params.equipoId,
                equipoCodigo: params.equipoCodigo
            },
            direccionIp: params.ip
        });
        const horaFirma = (0, _utils.horaCorta)(hora);
        return {
            mensaje: estado === "cumplida" ? (0, _constants.mensajeSalidaCumplida)(horaFirma) : (0, _constants.mensajeSalidaParcial)(horaFirma, minutosPerdidos),
            sesion: await this.ctx.requireSesion(sesion.id)
        };
    }
    async identificarEnKiosko(token, dto) {
        const { equipo, codigo: equipoCodigo } = await this.equiposService.validarKiosko(token);
        if (!equipo || equipo.proposito !== _constants.PROPOSITO_EQUIPO_SESIONES) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.EQUIPO_NO_AUTORIZADO);
        }
        const { persona } = await this.marcacionesService.autenticarCredencial(dto.codigo, dto.pin);
        if (persona.tipoPersona !== "docentes") {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.SOLO_DOCENTES);
        }
        const docente = await this.repository.docenteDePersona(persona.personaId);
        if (!docente?.activo) {
            throw new _common.ForbiddenException(_constants.MENSAJES_SESION.SOLO_DOCENTES);
        }
        return {
            docenteId: docente.id,
            nombre: persona.nombreCompleto,
            equipoId: equipo.id,
            equipoCodigo
        };
    }
    constructor(repository, equiposService, marcacionesService, auditService, ctx, cicloSvc, iaSvc, cacheService, planificacionesService){
        this.repository = repository;
        this.equiposService = equiposService;
        this.marcacionesService = marcacionesService;
        this.auditService = auditService;
        this.ctx = ctx;
        this.cicloSvc = cicloSvc;
        this.iaSvc = iaSvc;
        this.cacheService = cacheService;
        this.planificacionesService = planificacionesService;
        this.logger = new _common.Logger(SesionesFirmasService.name);
    }
};
SesionesFirmasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(7, (0, _common.Optional)()),
    _ts_param(8, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _equiposservice.EquiposService === "undefined" ? Object : _equiposservice.EquiposService,
        typeof _marcacionesservice.MarcacionesService === "undefined" ? Object : _marcacionesservice.MarcacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _sesionescontextohelper.SesionesContextoHelper === "undefined" ? Object : _sesionescontextohelper.SesionesContextoHelper,
        typeof _sesionescicloservice.SesionesCicloService === "undefined" ? Object : _sesionescicloservice.SesionesCicloService,
        typeof _sesionesiaservice.SesionesIaService === "undefined" ? Object : _sesionesiaservice.SesionesIaService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService,
        typeof _planificacionsesionesservice.PlanificacionSesionesService === "undefined" ? Object : _planificacionsesionesservice.PlanificacionSesionesService
    ])
], SesionesFirmasService);

//# sourceMappingURL=sesiones-firmas.service.js.map