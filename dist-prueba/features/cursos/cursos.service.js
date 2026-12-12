"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CursosService", {
    enumerable: true,
    get: function() {
        return CursosService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cursosrepository = require("./repositories/cursos.repository");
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
let CursosService = class CursosService {
    async findAll(filter) {
        return this.repository.findAll(filter);
    }
    async findById(id) {
        const curso = await this.repository.findById(id);
        if (!curso) {
            throw new _common.NotFoundException(`El curso con ID ${id} no existe.`);
        }
        return curso;
    }
    async create(dto, actorId, ip) {
        const existing = await this.repository.findByCodigo(dto.codigo);
        if (existing) {
            throw new _common.ConflictException("Ya existe un curso con ese código.");
        }
        const created = await this.repository.create(dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "cursos",
            registroId: created.id,
            valorNuevo: {
                codigo: created.codigo,
                nombre: created.nombre,
                areaCurricular: created.areaCurricular,
                colorHex: created.colorHex
            },
            direccionIp: ip
        });
        return created;
    }
    async update(id, dto, actorId, ip) {
        const existing = await this.findById(id);
        if (dto.codigo && dto.codigo.trim().toUpperCase() !== existing.codigo.toUpperCase()) {
            const codeDuplicate = await this.repository.findByCodigo(dto.codigo, id);
            if (codeDuplicate) {
                throw new _common.ConflictException("Ya existe un curso con ese código.");
            }
        }
        const updated = await this.repository.update(id, dto);
        if (!updated) {
            throw new _common.NotFoundException(`El curso con ID ${id} no existe.`);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "cursos",
            registroId: id,
            valorAnterior: {
                codigo: existing.codigo,
                nombre: existing.nombre,
                areaCurricular: existing.areaCurricular,
                colorHex: existing.colorHex
            },
            valorNuevo: {
                codigo: updated.codigo,
                nombre: updated.nombre,
                areaCurricular: updated.areaCurricular,
                colorHex: updated.colorHex
            },
            direccionIp: ip
        });
        return updated;
    }
    async desactivar(id, actorId, ip) {
        const existing = await this.findById(id);
        if (!existing.activo) {
            return existing;
        }
        const hasLoad = await this.repository.hasCargaAcademicaAnioEnCurso(id);
        if (hasLoad) {
            throw new _common.ConflictException("No se puede desactivar: el curso tiene carga académica en el año en curso.");
        }
        const updated = await this.repository.softDelete(id);
        if (!updated) {
            throw new _common.NotFoundException(`El curso con ID ${id} no existe.`);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "cursos",
            registroId: id,
            valorAnterior: {
                activo: true
            },
            valorNuevo: {
                activo: false,
                accion: "desactivar",
                eliminadoEn: updated.eliminadoEn
            },
            direccionIp: ip
        });
        return updated;
    }
    async reactivar(id, actorId, ip) {
        const existing = await this.findById(id);
        if (existing.activo) {
            return existing;
        }
        const codeDuplicate = await this.repository.findByCodigo(existing.codigo, id);
        if (codeDuplicate) {
            throw new _common.ConflictException("Ya existe otro curso activo con el mismo código. Modifíquelo antes de reactivar.");
        }
        const updated = await this.repository.reactivate(id);
        if (!updated) {
            throw new _common.NotFoundException(`El curso con ID ${id} no existe.`);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "cursos",
            registroId: id,
            valorAnterior: {
                activo: false
            },
            valorNuevo: {
                activo: true,
                accion: "reactivar"
            },
            direccionIp: ip
        });
        return updated;
    }
    constructor(repository, auditService){
        this.repository = repository;
        this.auditService = auditService;
    }
};
CursosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _cursosrepository.CursosRepository === "undefined" ? Object : _cursosrepository.CursosRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], CursosService);

//# sourceMappingURL=cursos.service.js.map