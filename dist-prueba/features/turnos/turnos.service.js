"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TurnosService", {
    enumerable: true,
    get: function() {
        return TurnosService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _turnosrepository = require("./repositories/turnos.repository");
const _turnovalidatorutil = require("./utils/turno-validator.util");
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
let TurnosService = class TurnosService {
    async findAll() {
        return this.turnosRepository.findAll();
    }
    async findById(id) {
        const turno = await this.turnosRepository.findById(id);
        if (!turno) {
            throw new _common.NotFoundException("Turno no encontrado.");
        }
        return turno;
    }
    async create(dto, actorId, ip) {
        // 1. Validar que no exista ya un turno para ese tipo de persona
        const existing = await this.turnosRepository.findByAplicaA(dto.aplicaA);
        if (existing) {
            throw new _common.ConflictException("Ya existe un turno para este tipo de persona.");
        }
        // 2. Validar reglas de horas y ventanas
        (0, _turnovalidatorutil.validateTurnoTimes)(dto);
        // 3. Crear el turno
        const created = await this.turnosRepository.create(dto);
        // 4. Auditoría asíncrona
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "turnos",
            registroId: created.id,
            valorNuevo: {
                aplicaA: created.aplicaA,
                horaEntrada: created.horaEntrada,
                horaSalida: created.horaSalida,
                toleranciaMin: created.toleranciaMin
            },
            direccionIp: ip
        });
        return created;
    }
    async update(id, dto, actorId, ip) {
        const current = await this.findById(id);
        // Si solo viene activo, tratar como toggleActivo
        if (dto.activo !== undefined && !dto.horaEntrada && !dto.horaSalida) {
            return this.toggleActivo(id, dto.activo, actorId, ip);
        }
        const merged = {
            horaEntrada: dto.horaEntrada ?? current.horaEntrada,
            horaSalida: dto.horaSalida ?? current.horaSalida,
            ventanaEntradaInicio: dto.ventanaEntradaInicio ?? current.ventanaEntradaInicio,
            ventanaEntradaFin: dto.ventanaEntradaFin ?? current.ventanaEntradaFin,
            ventanaSalidaInicio: dto.ventanaSalidaInicio ?? current.ventanaSalidaInicio,
            ventanaSalidaFin: dto.ventanaSalidaFin ?? current.ventanaSalidaFin,
            toleranciaMin: dto.toleranciaMin ?? current.toleranciaMin,
            diasLaborables: dto.diasLaborables ?? current.diasLaborables,
            ...dto.activo !== undefined ? {
                activo: dto.activo
            } : {}
        };
        // Validar reglas de horas y ventanas
        (0, _turnovalidatorutil.validateTurnoTimes)({
            horaEntrada: merged.horaEntrada,
            horaSalida: merged.horaSalida,
            ventanaEntradaInicio: merged.ventanaEntradaInicio,
            ventanaEntradaFin: merged.ventanaEntradaFin,
            ventanaSalidaInicio: merged.ventanaSalidaInicio,
            ventanaSalidaFin: merged.ventanaSalidaFin,
            toleranciaMin: merged.toleranciaMin,
            diasLaborables: merged.diasLaborables
        });
        const updated = await this.turnosRepository.update(id, merged);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "turnos",
            registroId: id,
            valorAnterior: {
                horaEntrada: current.horaEntrada,
                horaSalida: current.horaSalida,
                toleranciaMin: current.toleranciaMin
            },
            valorNuevo: {
                horaEntrada: updated.horaEntrada,
                horaSalida: updated.horaSalida,
                toleranciaMin: updated.toleranciaMin
            },
            direccionIp: ip
        });
        return updated;
    }
    async toggleActivo(id, activo, actorId, ip) {
        const current = await this.findById(id);
        const updated = await this.turnosRepository.toggleActivo(id, activo);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "turnos",
            registroId: id,
            valorAnterior: {
                activo: current.activo
            },
            valorNuevo: {
                activo: updated.activo
            },
            direccionIp: ip
        });
        return updated;
    }
    constructor(turnosRepository, auditService){
        this.turnosRepository = turnosRepository;
        this.auditService = auditService;
    }
};
TurnosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _turnosrepository.TurnosRepository === "undefined" ? Object : _turnosrepository.TurnosRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], TurnosService);

//# sourceMappingURL=turnos.service.js.map