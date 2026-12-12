"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApoderadosService", {
    enumerable: true,
    get: function() {
        return ApoderadosService;
    }
});
const _catalogosservice = require("../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _utils = require("../../common/utils");
const _cargosrepository = require("../cargos/repositories/cargos.repository");
const _personasrepository = require("../personas/repositories/personas.repository");
const _rolesrepository = require("../roles/repositories/roles.repository");
const _passwordgeneratorutil = require("../users/utils/password-generator.util");
const _constants = require("./constants");
const _apoderadosrepository = require("./repositories/apoderados.repository");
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
let ApoderadosService = class ApoderadosService {
    async findAll(query) {
        return this.repository.findAll(query);
    }
    async obtenerResumen(query) {
        return this.repository.obtenerResumen(query);
    }
    async findById(id) {
        const apoderado = await this.repository.findById(id);
        if (!apoderado) {
            throw new _common.NotFoundException(_constants.APODERADO_MESSAGES.NOT_FOUND);
        }
        return apoderado;
    }
    async findByEstudianteId(estudianteId) {
        return this.repository.findByEstudianteId(estudianteId);
    }
    async findMisEstudiantes(apoderadoPersonaId) {
        return this.repository.findEstudiantesByApoderadoPersonaId(apoderadoPersonaId);
    }
    async create(dto, actorId, ip) {
        // 1. Validar persona y unicidad de ficha
        if (dto.personaId) {
            const persona = await this.personasRepository.findById(dto.personaId);
            if (!persona) {
                throw new _common.NotFoundException("Persona seleccionada no encontrada en el padrón.");
            }
            const existingApoderado = await this.repository.findByPersonaId(dto.personaId);
            if (existingApoderado) {
                throw new _common.ConflictException(_constants.APODERADO_MESSAGES.PERSONA_YA_APODERADO);
            }
        } else if (dto.nuevaPersona) {
            const existingDoc = await this.personasRepository.findByDocumento(dto.nuevaPersona.tipoDocumento, dto.nuevaPersona.numeroDocumento.trim());
            if (existingDoc) {
                const existingApoderado = await this.repository.findByPersonaId(existingDoc.id);
                if (existingApoderado) {
                    throw new _common.ConflictException(_constants.APODERADO_MESSAGES.PERSONA_YA_APODERADO);
                }
                dto.personaId = existingDoc.id;
                dto.nuevaPersona = undefined;
            }
        } else {
            throw new _common.BadRequestException("Debe indicar una persona existente o los datos para registrarla.");
        }
        if (dto.gradoInstruccion) {
            await this.catalogos.exigirDisponible("grado_instruccion", dto.gradoInstruccion);
        }
        if (dto.estudianteId && dto.parentesco) {
            await this.catalogos.exigirDisponible("parentesco", dto.parentesco);
        }
        // 2. Resolver cargo Apoderado(a)
        const cargoApoderado = await this.cargosRepository.findByName(_constants.CARGO_APODERADO_DEFAULT);
        if (!cargoApoderado) {
            throw new _common.NotFoundException(_constants.APODERADO_MESSAGES.CARGO_NOT_FOUND);
        }
        // 3. Resolver rol Apoderado
        const rolApoderado = await this.rolesRepository.findByName(_constants.ROL_APODERADO_DEFAULT);
        if (!rolApoderado) {
            throw new _common.NotFoundException(_constants.APODERADO_MESSAGES.ROL_NOT_FOUND);
        }
        // 4. Generar contraseña temporal si se requiere crear cuenta nueva
        const tempPassword = (0, _passwordgeneratorutil.generateTemporaryPassword)(10);
        const contrasenaHash = await (0, _utils.hashPassword)(tempPassword);
        const created = await this.repository.create({
            dto,
            actorId,
            cargoId: cargoApoderado.id,
            rolId: rolApoderado.id,
            tempPassword,
            contrasenaHash
        });
        // 5. Auditoría inmutable
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "apoderados",
            registroId: created.apoderado.id,
            valorNuevo: {
                id: created.apoderado.id,
                personaId: created.apoderado.personaId,
                nombreCompleto: created.apoderado.persona.nombreCompleto,
                ocupacion: created.apoderado.ocupacion,
                gradoInstruccion: created.apoderado.gradoInstruccion,
                vinculoEstudianteId: dto.estudianteId,
                parentesco: dto.parentesco
            },
            direccionIp: ip
        });
        return created;
    }
    async update(id, dto, actorId, ip) {
        const existing = await this.findById(id);
        if (dto.gradoInstruccion) {
            await this.catalogos.exigirDisponible("grado_instruccion", dto.gradoInstruccion, existing.gradoInstruccion);
        }
        const updated = await this.repository.update(id, dto);
        if (!updated) {
            throw new _common.NotFoundException(_constants.APODERADO_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "apoderados",
            registroId: id,
            valorAnterior: {
                ocupacion: existing.ocupacion,
                centroLaboral: existing.centroLaboral,
                telefonoLaboral: existing.telefonoLaboral,
                gradoInstruccion: existing.gradoInstruccion
            },
            valorNuevo: {
                ...dto
            },
            direccionIp: ip
        });
        return updated;
    }
    async delete(id, actorId, ip) {
        const existing = await this.findById(id);
        const ok = await this.repository.delete(id, actorId);
        if (!ok) {
            throw new _common.NotFoundException(_constants.APODERADO_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: "apoderados",
            registroId: id,
            valorAnterior: {
                personaId: existing.personaId,
                nombreCompleto: existing.persona.nombreCompleto
            },
            direccionIp: ip
        });
        return {
            message: _constants.APODERADO_MESSAGES.DELETED_SUCCESS
        };
    }
    async vincularEstudiante(dto, actorId, ip) {
        const anterior = await this.repository.getVinculo(dto.estudianteId, dto.apoderadoId);
        await this.catalogos.exigirDisponible("parentesco", dto.parentesco, anterior?.parentesco);
        const vinculo = await this.repository.vincularEstudiante(dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "estudiante_apoderados",
            registroId: `${dto.estudianteId}:${dto.apoderadoId}`,
            valorNuevo: {
                estudianteId: dto.estudianteId,
                apoderadoId: dto.apoderadoId,
                parentesco: dto.parentesco,
                esPrincipal: dto.esPrincipal,
                viveConEstudiante: dto.viveConEstudiante
            },
            direccionIp: ip
        });
        return vinculo;
    }
    async desvincularEstudiante(estudianteId, apoderadoId, actorId, ip) {
        const vinculo = await this.repository.getVinculo(estudianteId, apoderadoId);
        if (!vinculo) {
            throw new _common.NotFoundException(_constants.APODERADO_MESSAGES.VINCULO_NOT_FOUND);
        }
        const ok = await this.repository.desvincularEstudiante(estudianteId, apoderadoId);
        if (!ok) {
            throw new _common.NotFoundException(_constants.APODERADO_MESSAGES.VINCULO_NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: "estudiante_apoderados",
            registroId: `${estudianteId}:${apoderadoId}`,
            valorAnterior: {
                estudianteId,
                apoderadoId,
                parentesco: vinculo.parentesco,
                esPrincipal: vinculo.esPrincipal
            },
            direccionIp: ip
        });
        return {
            message: _constants.APODERADO_MESSAGES.DESVINCULADO_SUCCESS
        };
    }
    constructor(repository, personasRepository, cargosRepository, rolesRepository, auditService, catalogos){
        this.repository = repository;
        this.personasRepository = personasRepository;
        this.cargosRepository = cargosRepository;
        this.rolesRepository = rolesRepository;
        this.auditService = auditService;
        this.catalogos = catalogos;
        this.logger = new _common.Logger(ApoderadosService.name);
    }
};
ApoderadosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _apoderadosrepository.ApoderadosRepository === "undefined" ? Object : _apoderadosrepository.ApoderadosRepository,
        typeof _personasrepository.PersonasRepository === "undefined" ? Object : _personasrepository.PersonasRepository,
        typeof _cargosrepository.CargosRepository === "undefined" ? Object : _cargosrepository.CargosRepository,
        typeof _rolesrepository.RolesRepository === "undefined" ? Object : _rolesrepository.RolesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], ApoderadosService);

//# sourceMappingURL=apoderados.service.js.map