"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GradosService", {
    enumerable: true,
    get: function() {
        return GradosService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cacheservice = require("../../core/cache/cache.service");
const _gradosrepository = require("./repositories/grados.repository");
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
const CLAVE_CACHE_GRADOS = "catalogos:grados:all";
const TTL_CACHE_GRADOS_SEGUNDOS = 600;
let GradosService = class GradosService {
    async findAll() {
        if (!this.cacheService) {
            return this.repository.findAll();
        }
        return this.cacheService.getOrSet(CLAVE_CACHE_GRADOS, ()=>this.repository.findAll(), TTL_CACHE_GRADOS_SEGUNDOS);
    }
    async findById(id) {
        const grado = await this.repository.findById(id);
        if (!grado) {
            throw new _common.NotFoundException(`El grado con ID ${id} no existe.`);
        }
        return grado;
    }
    async update(id, dto, actorId, ip) {
        const existing = await this.findById(id);
        const updated = await this.repository.updateNombre(id, dto.nombre.trim());
        if (!updated) {
            throw new _common.NotFoundException(`El grado con ID ${id} no existe.`);
        }
        await this.cacheService?.del(CLAVE_CACHE_GRADOS);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "grados",
            registroId: id,
            valorAnterior: {
                nombre: existing.nombre
            },
            valorNuevo: {
                nombre: updated.nombre
            },
            direccionIp: ip
        });
        return updated;
    }
    constructor(repository, auditService, cacheService){
        this.repository = repository;
        this.auditService = auditService;
        this.cacheService = cacheService;
    }
};
GradosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _gradosrepository.GradosRepository === "undefined" ? Object : _gradosrepository.GradosRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], GradosService);

//# sourceMappingURL=grados.service.js.map