"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PlanEstudiosService", {
    enumerable: true,
    get: function() {
        return PlanEstudiosService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cursos = require("../cursos");
const _grados = require("../grados");
const _planestudiosrepository = require("./repositories/plan-estudios.repository");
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
let PlanEstudiosService = class PlanEstudiosService {
    async getPlanByGrado(gradoId) {
        const grado = await this.gradosRepository.findById(gradoId);
        if (!grado) {
            throw new _common.NotFoundException(`El grado con ID ${gradoId} no existe.`);
        }
        const cursos = await this.repository.findByGradoId(gradoId);
        const totalHoras = cursos.reduce((sum, item)=>sum + item.horasSemanales, 0);
        return {
            gradoId,
            grado,
            totalHoras,
            cursos
        };
    }
    async addCurso(gradoId, dto, actorId, ip) {
        const grado = await this.gradosRepository.findById(gradoId);
        if (!grado) {
            throw new _common.NotFoundException(`El grado con ID ${gradoId} no existe.`);
        }
        if (!dto.horasSemanales || dto.horasSemanales <= 0) {
            throw new _common.BadRequestException("Las horas semanales deben ser mayores que 0.");
        }
        const curso = await this.cursosRepository.findById(dto.cursoId);
        if (!curso || !curso.activo) {
            throw new _common.BadRequestException("El curso no existe o se encuentra inactivo.");
        }
        const existingInPlan = await this.repository.findByGradoAndCurso(gradoId, dto.cursoId);
        if (existingInPlan) {
            throw new _common.ConflictException("El curso ya está en el plan de estudios de este grado.");
        }
        const created = await this.repository.create(gradoId, dto.cursoId, dto.horasSemanales);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "plan_estudios",
            registroId: created.id,
            valorNuevo: {
                gradoId,
                cursoId: dto.cursoId,
                horasSemanales: dto.horasSemanales
            },
            direccionIp: ip
        });
        return created;
    }
    async updateHoras(id, dto, actorId, ip) {
        const existing = await this.repository.findById(id);
        if (!existing) {
            throw new _common.NotFoundException(`La asignación en el plan de estudios con ID ${id} no existe.`);
        }
        if (!dto.horasSemanales || dto.horasSemanales <= 0) {
            throw new _common.BadRequestException("Las horas semanales deben ser mayores que 0.");
        }
        const updated = await this.repository.updateHoras(id, dto.horasSemanales);
        if (!updated) {
            throw new _common.NotFoundException(`La asignación en el plan de estudios con ID ${id} no existe.`);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "plan_estudios",
            registroId: id,
            valorAnterior: {
                horasSemanales: existing.horasSemanales
            },
            valorNuevo: {
                horasSemanales: updated.horasSemanales
            },
            direccionIp: ip
        });
        return updated;
    }
    async removeCurso(id, actorId, ip) {
        const existing = await this.repository.findById(id);
        if (!existing) {
            throw new _common.NotFoundException(`La asignación en el plan de estudios con ID ${id} no existe.`);
        }
        const hasLoad = await this.repository.hasCargaAcademicaEnGrado(existing.gradoId, existing.cursoId);
        if (hasLoad) {
            throw new _common.ConflictException("No se puede quitar: el curso tiene carga académica en secciones de este grado.");
        }
        await this.repository.delete(id);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: "plan_estudios",
            registroId: id,
            valorAnterior: {
                gradoId: existing.gradoId,
                cursoId: existing.cursoId,
                horasSemanales: existing.horasSemanales
            },
            direccionIp: ip
        });
        return {
            success: true,
            message: "Curso retirado del plan de estudios exitosamente."
        };
    }
    async copyPlan(origenGradoId, destinoGradoId, actorId, ip) {
        if (origenGradoId === destinoGradoId) {
            throw new _common.BadRequestException("El grado de origen y el grado de destino deben ser diferentes.");
        }
        const origenGrado = await this.gradosRepository.findById(origenGradoId);
        if (!origenGrado) {
            throw new _common.NotFoundException(`El grado de origen con ID ${origenGradoId} no existe.`);
        }
        const destinoGrado = await this.gradosRepository.findById(destinoGradoId);
        if (!destinoGrado) {
            throw new _common.NotFoundException(`El grado de destino con ID ${destinoGradoId} no existe.`);
        }
        const sourceCourses = await this.repository.findByGradoId(origenGradoId);
        if (sourceCourses.length === 0) {
            throw new _common.BadRequestException("El grado de origen no tiene cursos en su plan de estudios.");
        }
        const targetCourses = await this.repository.findByGradoId(destinoGradoId);
        if (targetCourses.length > 0) {
            throw new _common.ConflictException("El grado de destino ya cuenta con un plan de estudios. Elimine los cursos existentes antes de copiar.");
        }
        const copiedCourses = await this.repository.copyPlan(origenGradoId, destinoGradoId);
        const totalHoras = copiedCourses.reduce((sum, item)=>sum + item.horasSemanales, 0);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "plan_estudios",
            registroId: destinoGradoId,
            valorNuevo: {
                operacion: "copiar_plan",
                origenGradoId,
                destinoGradoId,
                cursosCopiados: copiedCourses.length,
                totalHoras
            },
            direccionIp: ip
        });
        return {
            mensaje: "Se copió el plan de estudios. Revise las horas antes de guardar.",
            totalHoras,
            cursos: copiedCourses
        };
    }
    constructor(repository, gradosRepository, cursosRepository, auditService){
        this.repository = repository;
        this.gradosRepository = gradosRepository;
        this.cursosRepository = cursosRepository;
        this.auditService = auditService;
    }
};
PlanEstudiosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _planestudiosrepository.PlanEstudiosRepository === "undefined" ? Object : _planestudiosrepository.PlanEstudiosRepository,
        typeof _grados.GradosRepository === "undefined" ? Object : _grados.GradosRepository,
        typeof _cursos.CursosRepository === "undefined" ? Object : _cursos.CursosRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], PlanEstudiosService);

//# sourceMappingURL=plan-estudios.service.js.map