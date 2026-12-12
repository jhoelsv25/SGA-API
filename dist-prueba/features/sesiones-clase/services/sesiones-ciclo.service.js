"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesCicloService", {
    enumerable: true,
    get: function() {
        return SesionesCicloService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _cacheservice = require("../../../core/cache/cache.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _calendarioservice = require("../../calendario/calendario.service");
const _utils = require("../../marcaciones/utils");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _variablessistemaservice = require("../../variables-sistema/variables-sistema.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils1 = require("../utils");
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
let SesionesCicloService = class SesionesCicloService {
    /** Crea las sesiones `pendiente` del día. Idempotente: no duplica las existentes. */ async generarDelDia(fecha = (0, _utils.ahoraEnColegio)().fecha) {
        const anio = await this.aniosService.anioVigente();
        if (!anio || anio.estado !== "en_curso") return 0;
        const enBimestre = anio.bimestres.some((b)=>b.fechaInicio.slice(0, 10) <= fecha && fecha <= b.fechaFin.slice(0, 10));
        if (!enBimestre) return 0;
        if (await this.calendarioService.suspendeClasesEn(fecha)) return 0;
        const bloques = await this.repository.bloquesDelDia(anio.id, (0, _utils.diaIsoDeFecha)(fecha));
        const creadas = await this.repository.insertarSesiones(fecha, (0, _utils1.planificarSesiones)(bloques));
        if (creadas > 0) {
            await this.auditService.log({
                accion: "crear",
                tabla: "sesiones_clase",
                valorNuevo: {
                    proceso: "generacion_diaria",
                    fecha,
                    sesiones: creadas
                }
            });
        }
        return creadas;
    }
    async anioVigenteId() {
        const anio = await this.aniosService.anioVigente();
        return anio?.id ?? null;
    }
    /** Cierre periódico (cada 45 min desde las 08:00): `pendiente` ya terminada → `no_cumplida`. */ async cerrarVencidas(ahora = (0, _utils.ahoraEnColegio)()) {
        const resultado = await this.repository.cerrarVencidas(ahora.fecha, ahora.hora);
        if (resultado.noCumplidas > 0) {
            await this.auditService.log({
                accion: "actualizar",
                tabla: "sesiones_clase",
                valorNuevo: {
                    proceso: "cierre_periodico",
                    fecha: ahora.fecha,
                    hora: ahora.hora,
                    ...resultado
                }
            });
        }
        return resultado.noCumplidas;
    }
    /** Cierre del día: pendiente → no_cumplida; en_curso → parcial "Sin firma de salida". */ async cerrarDelDia(fecha = (0, _utils.ahoraEnColegio)().fecha) {
        const { salidaAutomatica } = await this.ctx.configuracion();
        const resultado = await this.repository.cerrarDia(fecha, salidaAutomatica, _constants.OBSERVACION_SIN_SALIDA);
        if (resultado.noCumplidas + resultado.parciales > 0) {
            await this.auditService.log({
                accion: "actualizar",
                tabla: "sesiones_clase",
                valorNuevo: {
                    proceso: "cierre_diario",
                    fecha,
                    salidaAutomatica,
                    ...resultado
                }
            });
            if (resultado.docentesAfectados && resultado.docentesAfectados.length > 0) {
                await this.notificarDocentesSesionesCerradas(resultado.docentesAfectados, fecha);
            }
        }
    }
    async asegurarGeneracion(fecha) {
        const clave = `sesiones:generadas:${fecha}`;
        if (await this.cacheService?.get(clave)) {
            return;
        }
        await this.generarDelDia(fecha);
        await this.cacheService?.set(clave, true, 600);
    }
    /**
   * Notifica a los docentes si el switch 'notificacion.recordatorio_sesiones_docente'
   * está habilitado en la base de datos (RF-011 / RF-004).
   */ async notificarDocentesSesionesCerradas(docenteIds, fecha) {
        if (!this.notificacionesService || !this.variablesService || docenteIds.length === 0) return;
        try {
            const activo = await this.variablesService.isActiva("notificacion.recordatorio_sesiones_docente", true);
            if (!activo) return;
            const userIds = await this.repository.findUsuariosDeDocentes(docenteIds);
            for (const usuarioId of userIds){
                await this.notificacionesService.enviar({
                    usuarioId,
                    titulo: "Cierre de jornada escolar",
                    mensaje: `Se ha registrado el cierre de tus sesiones de clase correspondientes al ${fecha}. Recuerda registrar y firmar tus sesiones a tiempo.`,
                    tipo: "recordatorio",
                    enlaceUrl: "/admin/mis-sesiones"
                });
            }
        } catch  {
        // Silenciar para no frenar el cierre automático
        }
    }
    constructor(repository, aniosService, calendarioService, auditService, ctx, notificacionesService, variablesService, cacheService){
        this.repository = repository;
        this.aniosService = aniosService;
        this.calendarioService = calendarioService;
        this.auditService = auditService;
        this.ctx = ctx;
        this.notificacionesService = notificacionesService;
        this.variablesService = variablesService;
        this.cacheService = cacheService;
    }
};
SesionesCicloService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_param(7, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _calendarioservice.CalendarioService === "undefined" ? Object : _calendarioservice.CalendarioService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _sesionescontextohelper.SesionesContextoHelper === "undefined" ? Object : _sesionescontextohelper.SesionesContextoHelper,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], SesionesCicloService);

//# sourceMappingURL=sesiones-ciclo.service.js.map