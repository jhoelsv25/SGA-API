"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesPanelService", {
    enumerable: true,
    get: function() {
        return SesionesPanelService;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../../common/constants");
const _auditservice = require("../../../common/services/audit.service");
const _utils = require("../../marcaciones/utils");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _variablessistemaservice = require("../../variables-sistema/variables-sistema.service");
const _constants1 = require("../constants");
const _repositories = require("../repositories");
const _utils1 = require("../utils");
const _sesionescicloservice = require("./sesiones-ciclo.service");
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
let SesionesPanelService = class SesionesPanelService {
    async panelDeHoy() {
        const panel = await this.calcularPanel();
        await this.notificarAlertas(panel);
        return panel;
    }
    /**
   * Seguimiento por semana: las sesiones del rango tal como están. Las alertas de falta de firma
   * solo aplican al día de hoy, que es cuando todavía se pueden atender.
   */ async panelDeRango(desde, hasta) {
        const { fecha, hora } = (0, _utils.ahoraEnColegio)();
        const { toleranciaIngreso } = await this.ctx.configuracion();
        const alertas = await this.configuracionAlertas();
        const minutoActual = (0, _utils.minutosDelDia)(hora);
        const sesiones = (await this.repository.sesionesEnRango(desde, hasta)).map((s)=>{
            const esHoy = s.fecha === fecha;
            return {
                ...s,
                alerta: esHoy && s.estado === "pendiente" && minutoActual > (0, _utils.minutosDelDia)(s.horaInicio) + toleranciaIngreso,
                alertaSalida: esHoy ? this.alertaDeSalida(s, minutoActual, alertas.salidaMinutos) : null
            };
        });
        const totalAlertas = sesiones.filter((s)=>s.alerta || s.alertaSalida).length;
        return {
            fecha,
            sesiones,
            alertasMinutos: [],
            totalAlertas
        };
    }
    /** Tarea periódica: avisa alertas a supervisores y recordatorios de inicio a docentes. */ async evaluarAlertas() {
        const panel = await this.calcularPanel();
        await this.notificarAlertas(panel);
        await this.notificarRecordatoriosInicioDocente(panel);
    }
    async asignarReemplazo(sesionId, dto, actorId, ip) {
        const sesion = await this.ctx.requireSesion(sesionId);
        if (sesion.estado !== "pendiente") {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.REEMPLAZO_SOLO_PENDIENTE);
        }
        if (sesion.docenteId === dto.docenteId) {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.REEMPLAZO_MISMO_DOCENTE);
        }
        await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
        if (!await this.repository.docenteActivo(dto.docenteId)) {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.DOCENTE_NO_DISPONIBLE);
        }
        if (!await this.repository.reemplazar(sesionId, dto.docenteId)) {
            throw new _common.BadRequestException(_constants1.MENSAJES_SESION.REEMPLAZO_SOLO_PENDIENTE);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "sesiones_clase",
            registroId: sesionId,
            valorAnterior: {
                docenteId: sesion.docenteId
            },
            valorNuevo: {
                docenteId: dto.docenteId,
                motivo: "reemplazo"
            },
            direccionIp: ip
        });
        return this.ctx.requireSesion(sesionId);
    }
    async calcularPanel() {
        const { fecha, hora } = (0, _utils.ahoraEnColegio)();
        await this.cicloSvc.asegurarGeneracion(fecha);
        const { toleranciaIngreso } = await this.ctx.configuracion();
        const alertas = await this.configuracionAlertas();
        const minutoActual = (0, _utils.minutosDelDia)(hora);
        const sesiones = (await this.repository.sesionesDelDia(fecha)).map((s)=>({
                ...s,
                alerta: s.estado === "pendiente" && minutoActual > (0, _utils.minutosDelDia)(s.horaInicio) + toleranciaIngreso,
                alertaSalida: this.alertaDeSalida(s, minutoActual, alertas.salidaMinutos)
            }));
        const alertasMinutos = await this.alertasDeMinutos(fecha, alertas);
        const totalAlertas = sesiones.filter((s)=>s.alerta || s.alertaSalida).length + alertasMinutos.length;
        return {
            fecha,
            sesiones,
            alertasMinutos,
            totalAlertas
        };
    }
    alertaDeSalida(s, minutoActual, anticipacion) {
        if (anticipacion === null || s.estado !== "en_curso" || s.horaSalida) return null;
        const faltan = (0, _utils.minutosDelDia)(s.horaFin) - minutoActual;
        if (faltan > anticipacion) return null;
        return (0, _constants1.mensajeAlertaSalida)(s.cursoNombre, s.seccionNombre, (0, _utils1.apellidoDeNombre)(s.docenteNombre), Math.max(0, faltan));
    }
    async alertasDeMinutos(fecha, cfg) {
        const resultado = [];
        const periodos = [
            {
                periodo: "dia",
                umbral: cfg.umbralDia,
                desde: fecha,
                hasta: fecha
            },
            {
                periodo: "semana",
                umbral: cfg.umbralSemana,
                desde: (0, _utils1.lunesDeLaSemana)(fecha),
                hasta: (0, _utils1.viernesDeLaSemana)(fecha)
            }
        ];
        for (const { periodo, umbral, desde, hasta } of periodos){
            if (!umbral) continue;
            const filas = await this.repository.minutosPerdidosPorDocente(desde, hasta);
            for (const f of filas.filter((x)=>x.minutos >= umbral)){
                resultado.push({
                    docenteId: f.docenteId,
                    docenteNombre: f.docenteNombre,
                    periodo,
                    minutos: f.minutos,
                    umbral,
                    mensaje: (0, _constants1.mensajeAlertaMinutos)((0, _utils1.apellidoDeNombre)(f.docenteNombre), f.minutos, umbral, periodo)
                });
            }
        }
        return resultado;
    }
    async notificarAlertas(panel) {
        if (!this.notificacionesService) return;
        try {
            const pendientes = [];
            for (const s of panel.sesiones){
                if (s.alertaSalida) {
                    pendientes.push({
                        clave: `salida:${s.id}`,
                        mensaje: s.alertaSalida,
                        sesionId: s.id
                    });
                }
            }
            for (const a of panel.alertasMinutos){
                const inicio = a.periodo === "dia" ? panel.fecha : (0, _utils1.lunesDeLaSemana)(panel.fecha);
                pendientes.push({
                    clave: `minutos-${a.periodo}:${a.docenteId}:${inicio}`,
                    mensaje: a.mensaje,
                    sesionId: null
                });
            }
            if (pendientes.length === 0) return;
            const destinatarios = [
                ...new Set(await this.repository.usuariosConRol(_constants1.ROLES_ALERTA_SESION))
            ];
            for (const p of pendientes){
                if (!await this.repository.registrarAlertaEnviada(p.clave)) continue;
                for (const usuarioId of destinatarios){
                    await this.notificacionesService.enviar({
                        usuarioId,
                        titulo: "Alerta de seguimiento docente",
                        mensaje: p.mensaje,
                        tipo: "alerta",
                        enlaceUrl: _constants.MENU_SESIONES_HOY,
                        sesionClaseId: p.sesionId
                    });
                }
            }
        } catch (error) {
            this.logger.warn(`No se pudieron enviar las alertas de sesiones: ${error.message}`);
        }
    }
    /**
   * Envía recordatorio al docente 5 minutos antes del inicio y a la hora exacta de inicio
   * de cada sesión `pendiente` del día (una sola vez por sesión y momento).
   */ async notificarRecordatoriosInicioDocente(panel) {
        if (!this.notificacionesService || !this.repository.mapaUsuariosDeDocentes) return;
        try {
            if (this.variablesService) {
                const activo = await this.variablesService.isActiva("notificacion.recordatorio_sesiones_docente", true);
                if (!activo) return;
            }
            const minutoActual = (0, _utils.minutosDelDia)((0, _utils.ahoraEnColegio)().hora);
            const avisos = [];
            for (const s of panel.sesiones){
                if (s.estado !== "pendiente") continue;
                const faltan = (0, _utils.minutosDelDia)(s.horaInicio) - minutoActual;
                if (faltan > 0 && faltan <= 5) {
                    avisos.push({
                        clave: `inicio-5m:${s.id}`,
                        docenteId: s.docenteId,
                        sesionId: s.id,
                        titulo: faltan === 1 ? "Su clase inicia en 1 minuto" : `Su clase inicia en ${faltan} minutos`,
                        mensaje: `${s.cursoNombre} – ${s.seccionNombre} (${s.horaInicio}–${s.horaFin}). Recuerde acercarse al kiosko para firmar su ingreso.`
                    });
                } else if (faltan <= 0 && faltan >= -1) {
                    avisos.push({
                        clave: `inicio-exacto:${s.id}`,
                        docenteId: s.docenteId,
                        sesionId: s.id,
                        titulo: "Su clase está iniciando ahora",
                        mensaje: `${s.cursoNombre} – ${s.seccionNombre} (${s.horaInicio}–${s.horaFin}). Ya es la hora de inicio; firme su ingreso en el kiosko.`
                    });
                }
            }
            if (avisos.length === 0) return;
            const docenteIds = [
                ...new Set(avisos.map((a)=>a.docenteId))
            ];
            const usuariosPorDocente = await this.repository.mapaUsuariosDeDocentes(docenteIds);
            for (const aviso of avisos){
                const usuarioId = usuariosPorDocente.get(aviso.docenteId);
                if (!usuarioId) continue;
                if (!await this.repository.registrarAlertaEnviada(aviso.clave)) continue;
                await this.notificacionesService.enviar({
                    usuarioId,
                    titulo: aviso.titulo,
                    mensaje: aviso.mensaje,
                    tipo: "recordatorio",
                    enlaceUrl: "/admin/mi-clase",
                    sesionClaseId: aviso.sesionId
                });
            }
        } catch (error) {
            this.logger.warn(`No se pudieron enviar los recordatorios de inicio de sesión: ${error.message}`);
        }
    }
    async configuracionAlertas() {
        const valores = await this.repository.valoresVariables(Object.values(_constants1.VARIABLES_ALERTA));
        const entero = (codigo)=>{
            const n = Number.parseInt(valores.get(codigo) ?? "", 10);
            return Number.isNaN(n) || n < 0 ? null : n;
        };
        return {
            salidaMinutos: entero(_constants1.VARIABLES_ALERTA.SALIDA_MINUTOS),
            umbralDia: entero(_constants1.VARIABLES_ALERTA.UMBRAL_DIA),
            umbralSemana: entero(_constants1.VARIABLES_ALERTA.UMBRAL_SEMANA)
        };
    }
    constructor(repository, auditService, ctx, cicloSvc, notificacionesService, variablesService){
        this.repository = repository;
        this.auditService = auditService;
        this.ctx = ctx;
        this.cicloSvc = cicloSvc;
        this.notificacionesService = notificacionesService;
        this.variablesService = variablesService;
        this.logger = new _common.Logger(SesionesPanelService.name);
    }
};
SesionesPanelService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _sesionescontextohelper.SesionesContextoHelper === "undefined" ? Object : _sesionescontextohelper.SesionesContextoHelper,
        typeof _sesionescicloservice.SesionesCicloService === "undefined" ? Object : _sesionescicloservice.SesionesCicloService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService
    ])
], SesionesPanelService);

//# sourceMappingURL=sesiones-panel.service.js.map