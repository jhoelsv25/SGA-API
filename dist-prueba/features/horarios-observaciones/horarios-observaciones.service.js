"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosObservacionesService", {
    enumerable: true,
    get: function() {
        return HorariosObservacionesService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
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
let HorariosObservacionesService = class HorariosObservacionesService {
    async listarPorSeccion(seccionId) {
        return this.repository.listarPorSeccion(seccionId);
    }
    async crear(seccionId, dto, usuario, ip) {
        if (!await this.repository.existeSeccion(seccionId)) {
            throw new _common.NotFoundException("La sección no existe.");
        }
        const bloqueInfo = dto.horarioId ? await this.repository.infoBloque(dto.horarioId, seccionId) : null;
        if (dto.horarioId && !bloqueInfo) {
            throw new _common.NotFoundException("El bloque de horario no pertenece a esta sección.");
        }
        const contenido = dto.contenido.trim();
        const documentoUrl = dto.documentoUrl?.trim() || null;
        const tipo = dto.tipo ?? "observacion";
        const creada = await this.repository.crear({
            seccionId,
            horarioId: bloqueInfo?.horarioId ?? null,
            diaSemana: bloqueInfo?.diaSemana ?? null,
            horaInicio: bloqueInfo?.horaInicio ?? null,
            horaFin: bloqueInfo?.horaFin ?? null,
            cursoNombre: bloqueInfo?.cursoNombre ?? null,
            usuarioId: usuario.id,
            rolAutor: usuario.role ?? null,
            tipo,
            contenido,
            documentoUrl
        });
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "crear",
            tabla: "horarios_observaciones",
            registroId: creada.id,
            valorNuevo: {
                seccionId,
                horarioId: creada.horarioId,
                tipo,
                contenido,
                documentoUrl
            },
            direccionIp: ip
        });
        return creada;
    }
    constructor(repository, auditService){
        this.repository = repository;
        this.auditService = auditService;
    }
};
HorariosObservacionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.HorariosObservacionesRepository === "undefined" ? Object : _repositories.HorariosObservacionesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], HorariosObservacionesService);

//# sourceMappingURL=horarios-observaciones.service.js.map