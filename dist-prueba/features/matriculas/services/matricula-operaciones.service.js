"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculaOperacionesService", {
    enumerable: true,
    get: function() {
        return MatriculaOperacionesService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _libretasservice = require("../../libretas/libretas.service");
const _constants = require("../constants");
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let MatriculaOperacionesService = class MatriculaOperacionesService {
    /**
   * RF-009 HU3: Retirar a un estudiante matriculado.
   * La matrícula pasa a 'retirado', el estudiante pasa a 'retirado',
   * y se desactivan su cuenta y su credencial.
   */ async retirar(id, dto, actorId, ip) {
        const matricula = await this.matriculasRepository.findMatriculaById(id);
        if (!matricula) {
            throw new _common.NotFoundException(_constants.MATRICULA_MESSAGES.MATRICULA_NO_ENCONTRADA);
        }
        if (matricula.estado !== "matriculado") {
            throw new _common.BadRequestException(`Solo se pueden retirar matrículas en estado matriculado (estado actual: ${matricula.estado}).`);
        }
        if (!dto.fechaRetiro || !dto.motivoRetiro?.trim()) {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.RETIRO_INCOMPLETO);
        }
        // 1. Actualizar matrícula a 'retirado'
        await this.matriculasRepository.update(id, {
            estado: "retirado",
            fechaRetiro: dto.fechaRetiro,
            motivoRetiro: dto.motivoRetiro.trim()
        });
        // 2. Desactivar estudiante y credenciales
        await this.matriculasRepository.desactivarEstudianteYCredenciales(matricula.estudiante.id, "retirado", actorId);
        if (this.libretasService) {
            await this.libretasService.eliminarPendientesPorRetiro(id, dto.fechaRetiro);
        }
        const updated = await this.matriculasRepository.findMatriculaById(id);
        // 3. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "matriculas",
            registroId: id,
            valorAnterior: {
                estado: matricula.estado
            },
            valorNuevo: {
                estado: "retirado",
                fechaRetiro: dto.fechaRetiro,
                motivoRetiro: dto.motivoRetiro.trim()
            },
            direccionIp: ip
        });
        if (this.notificacionesService) {
            await this.notificacionesService.enviar({
                usuarioId: actorId,
                titulo: "Estudiante retirado",
                mensaje: `Se procesó el retiro de la matrícula para ${matricula.estudiante.nombres} ${matricula.estudiante.apellidos}.`,
                tipo: "alerta",
                enlaceUrl: `/admin/enrollment/${id}`,
                canales: [
                    "in_app"
                ]
            }).catch(()=>undefined);
        }
        return updated;
    }
    /**
   * RF-009 HU3: Trasladar a un estudiante a otro colegio.
   * La matrícula pasa a 'trasladado', el estudiante pasa a 'trasladado',
   * y se desactivan su cuenta y su credencial.
   */ async trasladar(id, dto, actorId, ip) {
        const matricula = await this.matriculasRepository.findMatriculaById(id);
        if (!matricula) {
            throw new _common.NotFoundException(_constants.MATRICULA_MESSAGES.MATRICULA_NO_ENCONTRADA);
        }
        if (matricula.estado !== "matriculado") {
            throw new _common.BadRequestException(`Solo se pueden trasladar matrículas en estado matriculado (estado actual: ${matricula.estado}).`);
        }
        if (!dto.fechaRetiro || !dto.colegioDestino?.trim()) {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.TRASLADO_INCOMPLETO);
        }
        const motivo = `Traslado a: ${dto.colegioDestino.trim()}${dto.motivo ? ` - ${dto.motivo.trim()}` : ""}`;
        // 1. Actualizar matrícula a 'trasladado'
        await this.matriculasRepository.update(id, {
            estado: "trasladado",
            fechaRetiro: dto.fechaRetiro,
            motivoRetiro: motivo
        });
        // 2. Desactivar estudiante y credenciales
        await this.matriculasRepository.desactivarEstudianteYCredenciales(matricula.estudiante.id, "trasladado", actorId);
        if (this.libretasService) {
            await this.libretasService.eliminarPendientesPorRetiro(id, dto.fechaRetiro);
        }
        const updated = await this.matriculasRepository.findMatriculaById(id);
        // 3. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "matriculas",
            registroId: id,
            valorAnterior: {
                estado: matricula.estado
            },
            valorNuevo: {
                estado: "trasladado",
                fechaRetiro: dto.fechaRetiro,
                motivoRetiro: motivo
            },
            direccionIp: ip
        });
        if (this.notificacionesService) {
            await this.notificacionesService.enviar({
                usuarioId: actorId,
                titulo: "Estudiante trasladado",
                mensaje: `Se procesó el traslado de ${matricula.estudiante.nombres} ${matricula.estudiante.apellidos} hacia ${dto.colegioDestino.trim()}.`,
                tipo: "alerta",
                enlaceUrl: `/admin/enrollment/${id}`,
                canales: [
                    "in_app"
                ]
            }).catch(()=>undefined);
        }
        return updated;
    }
    /**
   * RF-009 HU3: Cambiar de sección dentro del mismo año y al MISMO GRADO con vacantes.
   */ async cambiarSeccion(id, dto, actorId, ip) {
        const matricula = await this.matriculasRepository.findMatriculaById(id);
        if (!matricula) {
            throw new _common.NotFoundException(_constants.MATRICULA_MESSAGES.MATRICULA_NO_ENCONTRADA);
        }
        if (matricula.estado !== "matriculado") {
            throw new _common.BadRequestException("Solo se puede cambiar de sección a estudiantes en estado matriculado.");
        }
        if (matricula.seccionId === dto.nuevaSeccionId) {
            throw new _common.BadRequestException("La nueva sección es la misma que la sección actual.");
        }
        // 1. Validar que la nueva sección exista y esté activa
        const nuevaSeccion = await this.matriculasRepository.findSeccionById(dto.nuevaSeccionId);
        if (!nuevaSeccion || nuevaSeccion.estado !== "activa") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.SECCION_NO_ENCONTRADA);
        }
        // 2. Validar que pertenezca al MISMO AÑO ACADÉMICO
        if (nuevaSeccion.anioAcademicoId !== matricula.anioAcademicoId) {
            throw new _common.BadRequestException("La sección destino no pertenece al mismo año académico.");
        }
        // 3. Regla estricta: Solo se puede cambiar a una sección del MISMO GRADO
        if (nuevaSeccion.gradoId !== matricula.gradoId) {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.CAMBIO_OTRO_GRADO);
        }
        // 4. Validar que la nueva sección tenga vacantes disponibles
        if (nuevaSeccion.vacantesDisponibles <= 0) {
            throw new _common.BadRequestException(`La sección ${nuevaSeccion.gradoNombre} ${nuevaSeccion.nombre} no tiene vacantes disponibles.`);
        }
        // 5. Actualizar sección de la matrícula
        await this.matriculasRepository.update(id, {
            seccionId: dto.nuevaSeccionId
        });
        const updated = await this.matriculasRepository.findMatriculaById(id);
        // 6. Auditoría con motivo
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "matriculas",
            registroId: id,
            valorAnterior: {
                seccionId: matricula.seccionId,
                seccionNombre: matricula.seccionNombre
            },
            valorNuevo: {
                seccionId: nuevaSeccion.id,
                seccionNombre: nuevaSeccion.nombre,
                motivoCambio: dto.motivo.trim()
            },
            direccionIp: ip
        });
        if (this.notificacionesService) {
            await this.notificacionesService.enviar({
                usuarioId: actorId,
                titulo: "Cambio de sección",
                mensaje: `Se cambió la sección de ${matricula.estudiante.nombres} ${matricula.estudiante.apellidos} a ${nuevaSeccion.gradoNombre} - ${nuevaSeccion.nombre}.`,
                tipo: "informacion",
                enlaceUrl: `/admin/enrollment/${id}`,
                canales: [
                    "in_app"
                ]
            }).catch(()=>undefined);
        }
        return updated;
    }
    /**
   * RF-009 HU3: Anular una matrícula registrada por error.
   * Regla estricta: Solo si el estudiante NO tiene actividad registrada (asistencias o tareas).
   */ async anular(id, actorId, ip) {
        const matricula = await this.matriculasRepository.findMatriculaById(id);
        if (!matricula) {
            throw new _common.NotFoundException(_constants.MATRICULA_MESSAGES.MATRICULA_NO_ENCONTRADA);
        }
        // 1. Validar si ya tiene actividad registrada
        const tieneActividad = await this.matriculasRepository.hasActividadRegistrada(id);
        if (tieneActividad) {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.ANULACION_CON_ACTIVIDAD);
        }
        // 2. Eliminar la matrícula para liberar la vacante
        await this.matriculasRepository.delete(id);
        // 3. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: "matriculas",
            registroId: id,
            valorAnterior: {
                codigo: matricula.codigo,
                estudiante: matricula.estudiante.apellidos,
                seccion: matricula.seccionNombre
            },
            direccionIp: ip
        });
        return {
            message: "Matrícula anulada exitosamente."
        };
    }
    constructor(matriculasRepository, auditService, notificacionesService, libretasService){
        this.matriculasRepository = matriculasRepository;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
        this.libretasService = libretasService;
    }
};
MatriculaOperacionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.MatriculasRepository === "undefined" ? Object : _repositories.MatriculasRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _libretasservice.LibretasService === "undefined" ? Object : _libretasservice.LibretasService
    ])
], MatriculaOperacionesService);

//# sourceMappingURL=matricula-operaciones.service.js.map