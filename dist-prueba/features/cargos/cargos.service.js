"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargosService", {
    enumerable: true,
    get: function() {
        return CargosService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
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
let CargosService = class CargosService {
    async findAll(soloVigentes = false) {
        return this.cargosRepository.findAll(soloVigentes);
    }
    async findById(id) {
        const cargo = await this.cargosRepository.findById(id);
        if (!cargo) throw new _common.NotFoundException(_constants.CARGO_MESSAGES.NOT_FOUND);
        return cargo;
    }
    async create(dto, actorId, ip) {
        if (await this.cargosRepository.findByName(dto.nombre)) {
            throw new _common.ConflictException(_constants.CARGO_MESSAGES.DUPLICATE);
        }
        const roles = [
            ...new Set(dto.rolesSugeridosIds ?? [])
        ];
        await this.validarRoles(roles);
        const id = await this.cargosRepository.create({
            nombre: dto.nombre,
            descripcion: dto.descripcion ?? null
        }, roles);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "cargos",
            registroId: id,
            valorNuevo: {
                nombre: dto.nombre,
                rolesSugeridosIds: roles
            },
            direccionIp: ip
        });
        return this.findById(id);
    }
    async update(id, dto, actorId, ip) {
        const actual = await this.findById(id);
        if (dto.nombre && dto.nombre.toLowerCase() !== actual.nombre.toLowerCase()) {
            const existente = await this.cargosRepository.findByName(dto.nombre);
            if (existente && existente.id !== id) {
                throw new _common.ConflictException(_constants.CARGO_MESSAGES.DUPLICATE);
            }
        }
        const roles = dto.rolesSugeridosIds !== undefined ? [
            ...new Set(dto.rolesSugeridosIds)
        ] : undefined;
        if (roles) await this.validarRoles(roles);
        await this.cargosRepository.update(id, {
            ...dto.nombre !== undefined ? {
                nombre: dto.nombre
            } : {},
            ...dto.descripcion !== undefined ? {
                descripcion: dto.descripcion
            } : {}
        }, roles);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "cargos",
            registroId: id,
            valorAnterior: {
                nombre: actual.nombre,
                rolesSugeridosIds: actual.rolesSugeridos.map((p)=>p.id)
            },
            valorNuevo: {
                ...dto
            },
            direccionIp: ip
        });
        return this.findById(id);
    }
    async deactivate(id, actorId, ip) {
        const cargo = await this.findById(id);
        if (await this.cargosRepository.countPersonasVigentes(id) > 0) {
            throw new _common.BadRequestException(_constants.CARGO_MESSAGES.IN_USE);
        }
        await this.cargosRepository.setVigente(id, false);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "cargos",
            registroId: id,
            valorAnterior: {
                vigente: cargo.vigente
            },
            valorNuevo: {
                vigente: false
            },
            direccionIp: ip
        });
        return this.findById(id);
    }
    async reactivate(id, actorId, ip) {
        const cargo = await this.findById(id);
        await this.cargosRepository.setVigente(id, true);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "cargos",
            registroId: id,
            valorAnterior: {
                vigente: cargo.vigente
            },
            valorNuevo: {
                vigente: true
            },
            direccionIp: ip
        });
        return this.findById(id);
    }
    async validarRoles(ids) {
        if (ids.length === 0) return;
        if (await this.cargosRepository.countRolesActivos(ids) !== ids.length) {
            throw new _common.BadRequestException(_constants.CARGO_MESSAGES.ROL_INVALIDO);
        }
    }
    constructor(cargosRepository, auditService){
        this.cargosRepository = cargosRepository;
        this.auditService = auditService;
    }
};
CargosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.CargosRepository === "undefined" ? Object : _repositories.CargosRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], CargosService);

//# sourceMappingURL=cargos.service.js.map