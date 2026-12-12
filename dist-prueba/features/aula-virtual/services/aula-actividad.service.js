"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaActividadService", {
    enumerable: true,
    get: function() {
        return AulaActividadService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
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
let AulaActividadService = class AulaActividadService {
    async registrarActividad(dto, usuario) {
        let seccionId;
        if (dto.materialId) {
            const m = await this.repository.findMaterial(dto.materialId);
            if (!m) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.MATERIAL_NO_ENCONTRADO);
            const c = await this.ctx.requerirCurso(m.cursoSeccionId);
            seccionId = c.seccionId;
        } else if (dto.tareaId) {
            const t = await this.repository.findTarea(dto.tareaId);
            if (!t) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
            const c = await this.ctx.requerirCurso(t.cursoSeccionId);
            seccionId = c.seccionId;
        } else {
            throw new _common.BadRequestException("Debe indicar materialId o tareaId.");
        }
        const matricula = await this.repository.obtenerMatriculaActivaEstudiante(usuario.personaId, seccionId);
        if (!matricula) return {
            ok: true
        };
        await this.repository.registrarActividad({
            matriculaId: matricula.id,
            materialId: dto.materialId ?? null,
            tareaId: dto.tareaId ?? null,
            accion: dto.accion
        });
        return {
            ok: true
        };
    }
    async obtenerActividadMaterial(materialId, usuario) {
        const material = await this.repository.findMaterial(materialId);
        if (!material) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.MATERIAL_NO_ENCONTRADO);
        const curso = await this.ctx.requerirCurso(material.cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
        if (!esDocente && !esDirectivo) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        return this.repository.obtenerActividadMaterial(materialId, material.cursoSeccionId);
    }
    async obtenerActividadTarea(tareaId, usuario) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
        if (!esDocente && !esDirectivo) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        return this.repository.obtenerActividadTarea(tareaId, tarea.cursoSeccionId);
    }
    constructor(repository, aniosService, anioLectivoCls, auditService, contexto){
        this.repository = repository;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaActividadService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aulacontextohelper.AulaContextoHelper === "undefined" ? Object : _aulacontextohelper.AulaContextoHelper
    ])
], AulaActividadService);

//# sourceMappingURL=aula-actividad.service.js.map