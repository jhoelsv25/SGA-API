"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CredencialesService", {
    enumerable: true,
    get: function() {
        return CredencialesService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _utils = require("../../common/utils");
const _personasrepository = require("../personas/repositories/personas.repository");
const _constants = require("./constants");
const _credencialesrepository = require("./repositories/credenciales.repository");
const _utils1 = require("./utils");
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
let CredencialesService = class CredencialesService {
    async reemitir(dto, actorId, ip) {
        const persona = await this.personasRepository.findById(dto.personaId);
        if (!persona) {
            throw new _common.NotFoundException(_constants.CREDENCIAL_MESSAGES.PERSONA_NOT_FOUND);
        }
        const { pinPlano, pinHash } = (0, _utils1.generarPinConHash)();
        const nuevoCodigo = (0, _utils1.generarCodigoCredencial)(persona.numeroDocumento, true);
        const { nuevaCredencial, anteriorId, pinConservado } = await this.repository.reemitir({
            personaId: dto.personaId,
            motivo: dto.motivo.trim(),
            nuevoCodigo,
            nuevoPinHash: pinHash
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "credenciales",
            registroId: nuevaCredencial.id,
            valorAnterior: anteriorId ? {
                credencialAnteriorId: anteriorId
            } : undefined,
            valorNuevo: {
                codigo: nuevaCredencial.codigo,
                motivoAnulacion: dto.motivo.trim()
            },
            direccionIp: ip
        });
        return {
            id: nuevaCredencial.id,
            personaId: nuevaCredencial.personaId,
            codigo: nuevaCredencial.codigo,
            activa: nuevaCredencial.activa,
            emitidaEn: nuevaCredencial.emitidaEn,
            venceEn: nuevaCredencial.venceEn,
            pin: pinConservado ? undefined : pinPlano,
            mensaje: pinConservado ? _constants.CREDENCIAL_MESSAGES.REEMITIDA_CON_PIN_CONSERVADO : _constants.CREDENCIAL_MESSAGES.REEMITIDA_EXITO
        };
    }
    async cambiarPin(dto, personaId, actorId, ip) {
        const credencial = await this.repository.findActivaByPersonaId(personaId);
        if (!credencial) {
            throw new _common.NotFoundException(_constants.CREDENCIAL_MESSAGES.CREDENCIAL_NOT_FOUND);
        }
        if (dto.pinActual) {
            const hashActual = (0, _utils.hashSha256)(dto.pinActual);
            if (credencial.pinHash && credencial.pinHash !== hashActual) {
                throw new _common.BadRequestException(_constants.CREDENCIAL_MESSAGES.PIN_ACTUAL_INCORRECTO);
            }
        }
        const nuevoPinHash = (0, _utils.hashSha256)(dto.nuevoPin);
        await this.repository.actualizarPin(credencial.id, nuevoPinHash);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "credenciales",
            registroId: credencial.id,
            valorNuevo: {
                personaId
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants.CREDENCIAL_MESSAGES.PIN_ACTUALIZADO
        };
    }
    /** Soporte TI levanta el bloqueo por PIN errado sin cambiar el PIN. */ async desbloquearPin(personaId, actorId, ip) {
        const credencial = await this.repository.findActivaByPersonaId(personaId);
        if (!credencial) {
            throw new _common.NotFoundException(_constants.CREDENCIAL_MESSAGES.CREDENCIAL_NOT_FOUND);
        }
        await this.repository.desbloquear(credencial.id);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "credenciales",
            registroId: credencial.id,
            valorNuevo: {
                personaId,
                bloqueoPin: "restablecido"
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants.CREDENCIAL_MESSAGES.PIN_DESBLOQUEADO
        };
    }
    async obtenerCarne(personaId) {
        const carne = await this.repository.findPersonaForCarne(personaId);
        if (!carne) {
            throw new _common.NotFoundException(_constants.CREDENCIAL_MESSAGES.CREDENCIAL_NOT_FOUND);
        }
        return carne;
    }
    async obtenerActiva(personaId) {
        const cred = await this.repository.findActivaByPersonaId(personaId);
        if (!cred) {
            throw new _common.NotFoundException(_constants.CREDENCIAL_MESSAGES.CREDENCIAL_NOT_FOUND);
        }
        return {
            id: cred.id,
            personaId: cred.personaId,
            codigo: cred.codigo,
            activa: cred.activa,
            emitidaEn: cred.emitidaEn,
            venceEn: cred.venceEn
        };
    }
    async generarCarnePdf(personaId) {
        const carne = await this.obtenerCarne(personaId);
        return (0, _utils1.generarCarnePdf)({
            nombreCompleto: carne.nombreCompleto,
            tipoDocumento: carne.tipoDocumento,
            numeroDocumento: carne.numeroDocumento,
            fotoUrl: carne.fotoUrl,
            tipoRol: carne.tipoRol,
            codigoCredencial: carne.codigoCredencial,
            codigoInstitucional: carne.codigoInstitucional,
            emitidaEn: carne.emitidaEn,
            institucion: carne.institucion || {
                nombre: "I.E. De Mujeres Nuestra Señora del Carmen",
                distrito: "Lircay"
            }
        });
    }
    async generarCarnesSeccionPdf(seccionId) {
        const seccion = await this.repository.findSeccionInfo(seccionId);
        if (!seccion) {
            throw new _common.NotFoundException("La sección solicitada no fue encontrada.");
        }
        const carnes = await this.repository.findCarnesPorSeccion(seccionId);
        if (carnes.length === 0) {
            throw new _common.BadRequestException("La sección no cuenta con estudiantes matriculados activos o con credenciales de marcación activas.");
        }
        const institucionDefault = {
            nombre: "I.E. De Mujeres Nuestra Señora del Carmen",
            distrito: "Lircay"
        };
        const datosPdf = carnes.map((c)=>({
                nombreCompleto: c.nombreCompleto,
                tipoDocumento: c.tipoDocumento,
                numeroDocumento: c.numeroDocumento,
                fotoUrl: c.fotoUrl,
                tipoRol: c.tipoRol,
                codigoCredencial: c.codigoCredencial,
                codigoInstitucional: c.codigoInstitucional,
                emitidaEn: c.emitidaEn,
                institucion: c.institucion || institucionDefault
            }));
        return (0, _utils1.generarCarnetsA4Pdf)(datosPdf, `${seccion.gradoNombre} "${seccion.nombre}"`);
    }
    async generarCarnesDocentesPdf() {
        const carnes = await this.repository.findCarnesDocentes();
        if (carnes.length === 0) {
            throw new _common.BadRequestException("No se encontraron docentes activos con credenciales de marcación activas.");
        }
        const institucionDefault = {
            nombre: "I.E. De Mujeres Nuestra Señora del Carmen",
            distrito: "Lircay"
        };
        const datosPdf = carnes.map((c)=>({
                nombreCompleto: c.nombreCompleto,
                tipoDocumento: c.tipoDocumento,
                numeroDocumento: c.numeroDocumento,
                fotoUrl: c.fotoUrl,
                tipoRol: c.tipoRol,
                codigoCredencial: c.codigoCredencial,
                codigoInstitucional: c.codigoInstitucional,
                emitidaEn: c.emitidaEn,
                institucion: c.institucion || institucionDefault
            }));
        return (0, _utils1.generarCarnetsA4Pdf)(datosPdf, "Plana Docente Oficial");
    }
    constructor(repository, personasRepository, auditService){
        this.repository = repository;
        this.personasRepository = personasRepository;
        this.auditService = auditService;
    }
};
CredencialesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _credencialesrepository.CredencialesRepository === "undefined" ? Object : _credencialesrepository.CredencialesRepository,
        typeof _personasrepository.PersonasRepository === "undefined" ? Object : _personasrepository.PersonasRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], CredencialesService);

//# sourceMappingURL=credenciales.service.js.map