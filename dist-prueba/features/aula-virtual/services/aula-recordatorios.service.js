"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaRecordatoriosService", {
    enumerable: true,
    get: function() {
        return AulaRecordatoriosService;
    }
});
const _common = require("@nestjs/common");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _repositories = require("../repositories");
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
let AulaRecordatoriosService = class AulaRecordatoriosService {
    /**
   * Cron periódico cada 5 minutos:
   * 1. Detecta exámenes y tareas que vencen en menos de 35 minutos y avisa a estudiantes sin entrega.
   * 2. Detecta tareas vencidas recientemente y notifica a quienes no entregaron.
   */ async procesarRecordatoriosYVencimientos() {
        const ahora = new Date();
        let recordatoriosEnviados = 0;
        let vencimientosEnviados = 0;
        const en35Min = new Date(ahora.getTime() + 35 * 60 * 1000);
        const tareasPorVencer = await this.repository.findTareasParaVentana(ahora.toISOString(), en35Min.toISOString());
        for (const tarea of tareasPorVencer){
            const sinEntrega = await this.repository.findEstudiantesSinEntrega(tarea.id, tarea.seccionId, tarea.anioAcademicoId);
            const esExamen = tarea.tipo === "examen" || tarea.tipo === "cuestionario";
            const tipoNombre = esExamen ? "examen" : "trabajo";
            const enlaceUrl = `/admin/aula-virtual/${tarea.cursoSeccionId}?tab=tareas&tareaId=${tarea.id}&alerta=recordatorio_30m`;
            const msRestantes = new Date(tarea.fechaLimite).getTime() - ahora.getTime();
            const minRestantes = Math.max(1, Math.round(msRestantes / (60 * 1000)));
            for (const estudiante of sinEntrega){
                if (await this.repository.yaSeNotifico(estudiante.usuarioId, enlaceUrl)) continue;
                await this.notificaciones.enviar({
                    usuarioId: estudiante.usuarioId,
                    titulo: `⏳ ${esExamen ? "Examen" : "Trabajo"} por vencer en ${tarea.cursoNombre}`,
                    mensaje: esExamen ? `Tu ${tipoNombre} «${tarea.titulo}» vence en aproximadamente ${minRestantes} minutos. Recuerda ingresar a resolverlo.` : `Tu ${tipoNombre} «${tarea.titulo}» vence en aproximadamente ${minRestantes} minutos. No olvides adjuntar tu entrega.`,
                    tipo: "recordatorio",
                    enlaceUrl
                });
                recordatoriosEnviados++;
            }
        }
        const hace2Horas = new Date(ahora.getTime() - 2 * 60 * 60 * 1000);
        const tareasVencidas = await this.repository.findTareasParaVentana(hace2Horas.toISOString(), ahora.toISOString());
        for (const tarea of tareasVencidas){
            const sinEntrega = await this.repository.findEstudiantesSinEntrega(tarea.id, tarea.seccionId, tarea.anioAcademicoId);
            const enlaceUrl = `/admin/aula-virtual/${tarea.cursoSeccionId}?tab=tareas&tareaId=${tarea.id}&alerta=vencida`;
            for (const estudiante of sinEntrega){
                if (await this.repository.yaSeNotifico(estudiante.usuarioId, enlaceUrl)) continue;
                const extraTardia = tarea.permiteEntregaTardia ? " La tarea permite entregas tardías con penalización." : " La tarea no acepta entregas fuera de plazo.";
                await this.notificaciones.enviar({
                    usuarioId: estudiante.usuarioId,
                    titulo: `⚠️ Plazo vencido en ${tarea.cursoNombre}`,
                    mensaje: `El plazo para «${tarea.titulo}» ha finalizado y no registraste ninguna entrega.${extraTardia}`,
                    tipo: "alerta",
                    enlaceUrl
                });
                vencimientosEnviados++;
            }
        }
        return {
            recordatoriosEnviados,
            vencimientosEnviados
        };
    }
    constructor(repository, notificaciones){
        this.repository = repository;
        this.notificaciones = notificaciones;
    }
};
AulaRecordatoriosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], AulaRecordatoriosService);

//# sourceMappingURL=aula-recordatorios.service.js.map