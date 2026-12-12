"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesComunService", {
    enumerable: true,
    get: function() {
        return ObservacionesComunService;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../../common/constants");
const _auditservice = require("../../../common/services/audit.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants1 = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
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
let ObservacionesComunService = class ObservacionesComunService {
    async cargar(id) {
        const fila = await this.repository.obtener(id);
        if (!fila) throw new _common.NotFoundException(_constants1.MENSAJES_OBSERVACION.NO_ENCONTRADA);
        return fila;
    }
    /**
   * Quien trabaja una observación es su observador (o el Administrador). El docente evaluado
   * nunca participa, aunque la misma cuenta tenga otro rol con la opción (RF-023, calificación).
   */ exigirObservador(actor, obs) {
        if (actor.personaId === obs.docentePersonaId) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
        }
        if (actor.role === _constants1.ROL_ADMINISTRADOR) return;
        if (actor.id !== obs.observadorUsuarioId) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
        }
    }
    /** Con el bimestre cerrado no se programa, reprograma, cancela ni se toman notas. */ exigirBimestreAbierto(estadoPeriodo) {
        if (estadoPeriodo === "cerrado") {
            throw new _common.ForbiddenException(_constants1.MENSAJES_OBSERVACION.BIMESTRE_CERRADO);
        }
    }
    async entero(codigo, porDefecto) {
        const valores = await this.repository.valoresVariables([
            codigo
        ]);
        const valor = Number(valores.get(codigo));
        return Number.isFinite(valor) ? valor : porDefecto;
    }
    anticipacionMinima() {
        return this.entero(_constants1.VARIABLES_OBSERVACION.ANTICIPACION, _constants1.ANTICIPACION_POR_DEFECTO);
    }
    cantidadObjetivo() {
        return this.entero(_constants1.VARIABLES_OBSERVACION.CANTIDAD_OBJETIVO, _constants1.CANTIDAD_OBJETIVO_POR_DEFECTO);
    }
    plazoDescargo() {
        return this.entero(_constants1.VARIABLES_OBSERVACION.PLAZO_DESCARGO, _constants1.PLAZO_DESCARGO_POR_DEFECTO);
    }
    /** Último día para comentar: la fecha de la retroalimentación más el plazo (días calendario). */ async fechaLimiteComentario(obs) {
        const base = obs.retroalimentadaEn?.slice(0, 10) ?? obs.retroFecha;
        if (!base) return null;
        return (0, _utils.sumarDias)(base, await this.plazoDescargo());
    }
    async instrumentoDe(obs) {
        const instrumento = await this.repository.instrumento(obs.instrumentoId);
        return instrumento?.contenido ?? {
            desempenos: []
        };
    }
    /** Calificación con la descripción del nivel elegido y la etiqueta informativa (sin nota global). */ calificacionConDescripcion(fila, contenido) {
        const desempeno = contenido.desempenos.find((d)=>d.numero === fila.desempeno);
        const nivel = desempeno?.niveles.find((n)=>n.nivel === fila.nivel);
        return {
            desempeno: fila.desempeno,
            desempenoNombre: desempeno?.nombre ?? null,
            nivel: fila.nivel,
            nivelRomano: _constants1.NIVEL_ROMANO[fila.nivel],
            nivelNombre: _constants1.NIVEL_NOMBRE[fila.nivel],
            grupo: (0, _constants1.nivelGrupo)(fila.nivel),
            descripcionNivel: nivel?.descripcion ?? null,
            fundamento: fila.fundamento,
            version: fila.version
        };
    }
    async auditar(actor, accion, tabla, registroId, valorNuevo, valorAnterior) {
        await this.auditService.log({
            usuarioId: actor.id,
            accion,
            tabla,
            registroId,
            valorNuevo,
            valorAnterior: valorAnterior ?? null
        });
    }
    /** Un aviso fallido no debe deshacer lo ya guardado. */ async notificarDocente(docenteId, titulo, mensaje, observacionId, /** Detalle solo cuando el docente ya puede verla (retroalimentada); antes, la lista. */ aDetalle = false) {
        try {
            const usuarioId = await this.repository.usuarioDeDocente(docenteId);
            if (!usuarioId) return;
            await this.notificaciones.enviar({
                usuarioId,
                titulo,
                mensaje: mensaje.slice(0, 500),
                tipo: "informacion",
                enlaceUrl: aDetalle ? `${_constants.MENU_MIS_OBSERVACIONES}/${observacionId}` : _constants.MENU_MIS_OBSERVACIONES
            });
        } catch (error) {
            this.logger.warn(`No se pudo notificar al docente: ${error.message}`);
        }
    }
    async notificarUsuario(usuarioId, titulo, mensaje, tipo, observacionId) {
        try {
            await this.notificaciones.enviar({
                usuarioId,
                titulo,
                mensaje: mensaje.slice(0, 500),
                tipo,
                enlaceUrl: `${_constants.MENU_OBSERVACIONES_AULA}/${observacionId}`
            });
        } catch (error) {
            this.logger.warn(`No se pudo notificar: ${error.message}`);
        }
    }
    constructor(repository, auditService, notificaciones){
        this.repository = repository;
        this.auditService = auditService;
        this.notificaciones = notificaciones;
        this.logger = new _common.Logger(ObservacionesComunService.name);
    }
};
ObservacionesComunService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.ObservacionesAulaRepository === "undefined" ? Object : _repositories.ObservacionesAulaRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], ObservacionesComunService);

//# sourceMappingURL=observaciones-comun.service.js.map