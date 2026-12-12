"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BiometricoService", {
    enumerable: true,
    get: function() {
        return BiometricoService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _utils = require("../marcaciones/utils");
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
let BiometricoService = class BiometricoService {
    async obtenerCodigo(personaId) {
        const persona = await this.repository.findPersonaBasica(personaId);
        if (!persona) throw new _common.NotFoundException(_constants.MENSAJES_BIOMETRICO.PERSONA_NO_ENCONTRADA);
        return {
            personaId,
            nombreCompleto: persona.nombreCompleto,
            codigoBiometrico: persona.codigoBiometrico,
            mensaje: ""
        };
    }
    async asignarCodigo(personaId, dto, actorId, ip) {
        const persona = await this.repository.findPersonaBasica(personaId);
        if (!persona) throw new _common.NotFoundException(_constants.MENSAJES_BIOMETRICO.PERSONA_NO_ENCONTRADA);
        const codigo = dto.codigo.trim();
        const otra = await this.repository.findPersonaPorCodigo(codigo);
        if (otra && otra.id !== personaId) {
            throw new _common.ConflictException(_constants.MENSAJES_BIOMETRICO.CODIGO_REPETIDO);
        }
        try {
            await this.repository.asignarCodigo(personaId, codigo);
        } catch (error) {
            if ((0, _utils.esViolacionUnica)(error)) {
                throw new _common.ConflictException(_constants.MENSAJES_BIOMETRICO.CODIGO_REPETIDO);
            }
            throw error;
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "personas",
            registroId: personaId,
            valorAnterior: {
                codigoBiometrico: persona.codigoBiometrico
            },
            valorNuevo: {
                codigoBiometrico: codigo
            },
            direccionIp: ip
        });
        return {
            personaId,
            nombreCompleto: persona.nombreCompleto,
            codigoBiometrico: codigo,
            mensaje: _constants.MENSAJES_BIOMETRICO.CODIGO_ASIGNADO(persona.nombreCompleto)
        };
    }
    async quitarCodigo(personaId, actorId, ip) {
        const persona = await this.repository.findPersonaBasica(personaId);
        if (!persona) throw new _common.NotFoundException(_constants.MENSAJES_BIOMETRICO.PERSONA_NO_ENCONTRADA);
        await this.repository.asignarCodigo(personaId, null);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "personas",
            registroId: personaId,
            valorAnterior: {
                codigoBiometrico: persona.codigoBiometrico
            },
            valorNuevo: {
                codigoBiometrico: null
            },
            direccionIp: ip
        });
        return {
            personaId,
            nombreCompleto: persona.nombreCompleto,
            codigoBiometrico: null,
            mensaje: _constants.MENSAJES_BIOMETRICO.CODIGO_QUITADO(persona.nombreCompleto)
        };
    }
    async obtenerProgramacion() {
        const { horarios, actualizadoEn } = await this.repository.listarProgramacion();
        return {
            horarios,
            actualizadoEn,
            mensaje: ""
        };
    }
    /** Reemplaza la lista de horas. Las tareas de Windows se crean después, desde el programa del reloj. */ async guardarProgramacion(dto, actorId, ip) {
        const vistas = new Set();
        for (const h of dto.horarios){
            if (vistas.has(h.hora)) throw new _common.BadRequestException(_constants.MENSAJES_BIOMETRICO.HORA_REPETIDA(h.hora));
            vistas.add(h.hora);
        }
        const dias = (d)=>[
                ...new Set(d.split(","))
            ].sort().join(",");
        const nuevos = dto.horarios.map((h)=>({
                hora: h.hora,
                dias: dias(h.dias),
                activa: h.activa
            })).sort((a, b)=>a.hora.localeCompare(b.hora));
        const anterior = await this.repository.listarProgramacion();
        await this.repository.reemplazarProgramacion(nuevos);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "biometrico_programacion",
            registroId: "programacion",
            valorAnterior: {
                horarios: anterior.horarios
            },
            valorNuevo: {
                horarios: nuevos
            },
            direccionIp: ip
        });
        const actual = await this.repository.listarProgramacion();
        return {
            horarios: actual.horarios,
            actualizadoEn: actual.actualizadoEn,
            mensaje: _constants.MENSAJES_BIOMETRICO.PROGRAMACION_GUARDADA
        };
    }
    async listarSincronizaciones() {
        return this.repository.listarSincronizaciones();
    }
    constructor(repository, auditService){
        this.repository = repository;
        this.auditService = auditService;
    }
};
BiometricoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.BiometricoRepository === "undefined" ? Object : _repositories.BiometricoRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], BiometricoService);

//# sourceMappingURL=biometrico.service.js.map