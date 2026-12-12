"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SupervisionPlanificacionService", {
    enumerable: true,
    get: function() {
        return SupervisionPlanificacionService;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../../common/constants");
const _auditservice = require("../../../common/services/audit.service");
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants1 = require("../constants");
const _planificacionsesionesservice = require("./planificacion-sesiones.service");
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
const aMinutos = (hora)=>{
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
};
let SupervisionPlanificacionService = class SupervisionPlanificacionService {
    /** Sesiones del día con la marca «Sin planificación». */ async panel(fecha) {
        const dia = fecha ?? (0, _marcacionreglasutil.ahoraEnColegio)().fecha;
        const filas = await this.repository.sesionesConPlanificacion(dia);
        return {
            fecha: dia,
            sesiones: filas.map((f)=>({
                    ...f,
                    sinPlanificacion: f.planificacionId === null
                }))
        };
    }
    /** Planificaciones de cualquier día o docente, para revisar lo pasado y lo próximo. */ async historial(query) {
        return await this.repository.historial({
            ...(0, _planificacionsesionesservice.rangoDe)(query),
            docenteId: query.docenteId,
            estado: query.estado
        });
    }
    async detalle(id) {
        return await this.planificaciones.completar(await this.planificaciones.cargar(id));
    }
    /** El mismo documento que ve el docente: quien supervisa lo lee sin ser su autor. */ async documento(id) {
        return await this.planificaciones.armarDocumento(await this.detalle(id));
    }
    async comentar(id, texto, actor) {
        const plan = await this.planificaciones.cargar(id);
        if (plan.docentePersonaId === actor.personaId) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.SUPERVISOR_NO_EDITA);
        }
        const comentarioId = await this.repository.agregarComentario(id, actor.id, texto.trim());
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "crear",
            tabla: "planificaciones_comentarios",
            registroId: comentarioId,
            valorNuevo: {
                planificacionId: id
            },
            valorAnterior: null
        });
        await this.avisarDocente(plan.docenteId, plan.titulo, id);
        return {
            mensaje: _constants1.MENSAJES_PLANIFICACION.COMENTARIO_ENVIADO,
            comentarios: await this.repository.comentariosDe(id)
        };
    }
    /** Horas en que el supervisor vio al docente en el aula, o «no estuvo en el aula». */ async registrarHorasReales(sesionId, dto, actor) {
        const sesion = await this.repository.sesion(sesionId);
        if (!sesion) throw new _common.NotFoundException(_constants1.MENSAJES_PLANIFICACION.SESION_NO_ENCONTRADA);
        let horaInicio = null;
        let horaFin = null;
        if (dto.enAula) {
            if (!dto.horaInicio || !dto.horaFin) throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.HORAS_FALTAN);
            if (aMinutos(dto.horaFin) <= aMinutos(dto.horaInicio)) {
                throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.HORAS_INVALIDAS);
            }
            horaInicio = dto.horaInicio;
            horaFin = dto.horaFin;
        }
        await this.repository.guardarVerificacion(sesionId, {
            enAula: dto.enAula,
            horaInicio,
            horaFin,
            observacion: dto.observacion?.trim() || null,
            usuarioId: actor.id
        });
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "sesiones_verificacion_aula",
            registroId: sesionId,
            valorNuevo: {
                enAula: dto.enAula,
                horaInicio,
                horaFin
            },
            valorAnterior: null
        });
        return {
            mensaje: _constants1.MENSAJES_PLANIFICACION.HORAS_REGISTRADAS,
            verificacion: await this.repository.verificacionDeSesion(sesionId)
        };
    }
    /** Un aviso fallido no deshace el comentario ya guardado. */ async avisarDocente(docenteId, titulo, planificacionId) {
        try {
            const usuarioId = await this.repository.usuarioDeDocente(docenteId);
            if (!usuarioId) return;
            await this.notificaciones.enviar({
                usuarioId,
                titulo: "Comentario en su planificación",
                mensaje: `Hay un comentario nuevo en la sesión «${titulo}».`.slice(0, 500),
                tipo: "informacion",
                enlaceUrl: `${_constants.MENU_PLANIFICACION_SESIONES}/${planificacionId}`
            });
        } catch (error) {
            this.logger.warn(`No se pudo avisar al docente: ${error.message}`);
        }
    }
    constructor(repository, planificaciones, auditService, notificaciones){
        this.repository = repository;
        this.planificaciones = planificaciones;
        this.auditService = auditService;
        this.notificaciones = notificaciones;
        this.logger = new _common.Logger(SupervisionPlanificacionService.name);
    }
};
SupervisionPlanificacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.PlanificacionSesionesRepository === "undefined" ? Object : _repositories.PlanificacionSesionesRepository,
        typeof _planificacionsesionesservice.PlanificacionSesionesService === "undefined" ? Object : _planificacionsesionesservice.PlanificacionSesionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], SupervisionPlanificacionService);

//# sourceMappingURL=supervision-planificacion.service.js.map