"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PendientesProyectoService", {
    enumerable: true,
    get: function() {
        return PendientesProyectoService;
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
const TABLA = "pendientes_proyecto";
let PendientesProyectoService = class PendientesProyectoService {
    listar() {
        return this.repository.listar();
    }
    async crear(dto, actorId, ip) {
        if (dto.codigo && await this.repository.existeCodigo(dto.codigo)) {
            throw new _common.ConflictException(_constants.MENSAJES_PENDIENTES.CODIGO_REPETIDO);
        }
        const creado = await this.repository.crear({
            codigo: dto.codigo || null,
            titulo: dto.titulo,
            detalle: dto.detalle || null,
            responsable: dto.responsable,
            actualizadoPorId: actorId
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: TABLA,
            registroId: creado.id,
            valorNuevo: creado,
            direccionIp: ip
        });
        return creado;
    }
    async actualizar(id, dto, actorId, ip) {
        const anterior = await this.repository.buscarPorId(id);
        if (!anterior) throw new _common.NotFoundException(_constants.MENSAJES_PENDIENTES.NO_ENCONTRADO);
        const estado = dto.estado ?? anterior.estado;
        const respuesta = dto.respuesta ?? anterior.respuesta;
        if ((estado === "resuelto" || estado === "descartado") && !respuesta) {
            throw new _common.BadRequestException(_constants.MENSAJES_PENDIENTES.RESPUESTA_REQUERIDA);
        }
        const actualizado = await this.repository.actualizar(id, {
            ...dto,
            actualizadoPorId: actorId
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            registroId: id,
            valorAnterior: anterior,
            valorNuevo: actualizado,
            direccionIp: ip
        });
        return actualizado;
    }
    constructor(repository, auditService){
        this.repository = repository;
        this.auditService = auditService;
    }
};
PendientesProyectoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.PendientesProyectoRepository === "undefined" ? Object : _repositories.PendientesProyectoRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], PendientesProyectoService);

//# sourceMappingURL=pendientes-proyecto.service.js.map