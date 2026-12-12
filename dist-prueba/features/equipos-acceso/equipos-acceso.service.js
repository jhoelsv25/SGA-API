"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposAccesoService", {
    enumerable: true,
    get: function() {
        return EquiposAccesoService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _constants = require("./constants");
const _equiposaccesorepository = require("./repositories/equipos-acceso.repository");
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
const TABLA = "equipos_acceso";
let EquiposAccesoService = class EquiposAccesoService {
    findAll(estado, plataforma) {
        return this.repositorio.findAll(estado, plataforma);
    }
    /** Equipo del programa del reloj; si el id es de otro tipo de equipo, no lo expone. */ async asegurarEquipoAgente(id) {
        const equipo = await this.repositorio.findById(id);
        if (!equipo || equipo.plataforma !== _constants.PLATAFORMA_AGENTE_BIOMETRICO) {
            throw new _common.NotFoundException("Equipo del agente biométrico no encontrado.");
        }
    }
    async autorizar(id, actorId, vigenteHasta, ip) {
        if (vigenteHasta && new Date(vigenteHasta).getTime() <= Date.now()) {
            throw new _common.BadRequestException("La fecha límite debe ser posterior a hoy.");
        }
        return this.resolver(id, actorId, _constants.ESTADO_EQUIPO_ACCESO.AUTORIZADO, null, vigenteHasta ?? null, ip);
    }
    rechazar(id, actorId, motivo, ip) {
        return this.resolver(id, actorId, _constants.ESTADO_EQUIPO_ACCESO.RECHAZADO, motivo ?? null, null, ip);
    }
    revocar(id, actorId, motivo, ip) {
        return this.resolver(id, actorId, _constants.ESTADO_EQUIPO_ACCESO.REVOCADO, motivo ?? null, null, ip);
    }
    // Transiciones: pendiente → autorizado/rechazado; autorizado → revocado; rechazado/revocado → autorizado.
    permitida(desde, hacia) {
        const { PENDIENTE, AUTORIZADO, RECHAZADO, REVOCADO } = _constants.ESTADO_EQUIPO_ACCESO;
        if (hacia === AUTORIZADO) return desde !== AUTORIZADO;
        if (hacia === RECHAZADO) return desde === PENDIENTE;
        return hacia === REVOCADO && desde === AUTORIZADO;
    }
    async resolver(id, actorId, estado, motivo, vigenteHasta, ip) {
        const actual = await this.repositorio.findById(id);
        if (!actual) throw new _common.NotFoundException("Equipo de acceso no encontrado.");
        if (!this.permitida(actual.estado, estado)) {
            throw new _common.BadRequestException("El equipo no está en un estado que permita esta acción.");
        }
        const actualizado = await this.repositorio.resolver(id, {
            estado,
            resueltoPor: actorId,
            motivo: motivo?.trim() || null,
            vigenteHasta
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            registroId: id,
            valorAnterior: {
                estado: actual.estado
            },
            valorNuevo: {
                estado,
                motivo: actualizado.motivo,
                vigenteHasta: actualizado.vigenteHasta
            },
            direccionIp: ip
        });
        return actualizado;
    }
    constructor(repositorio, auditService){
        this.repositorio = repositorio;
        this.auditService = auditService;
    }
};
EquiposAccesoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _equiposaccesorepository.EquiposAccesoRepository === "undefined" ? Object : _equiposaccesorepository.EquiposAccesoRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], EquiposAccesoService);

//# sourceMappingURL=equipos-acceso.service.js.map