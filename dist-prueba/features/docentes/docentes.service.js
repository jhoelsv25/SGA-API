"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DocentesService", {
    enumerable: true,
    get: function() {
        return DocentesService;
    }
});
const _catalogosservice = require("../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _utils = require("../../common/utils");
const _cargosrepository = require("../cargos/repositories/cargos.repository");
const _estudiantesrepository = require("../estudiantes/repositories/estudiantes.repository");
const _fichaacademicautil = require("../personas/utils/ficha-academica.util");
const _personasrepository = require("../personas/repositories/personas.repository");
const _rolesrepository = require("../roles/repositories/roles.repository");
const _passwordgeneratorutil = require("../users/utils/password-generator.util");
const _constants = require("./constants");
const _docentesrepository = require("./repositories/docentes.repository");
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
let DocentesService = class DocentesService {
    async findAll(query) {
        return this.repository.findAll(query);
    }
    async obtenerResumen(query) {
        return this.repository.obtenerResumen(query);
    }
    async findById(id) {
        const docente = await this.repository.findById(id);
        if (!docente) {
            throw new _common.NotFoundException(_constants.DOCENTE_MESSAGES.NOT_FOUND);
        }
        return docente;
    }
    async obtenerDetalle(id, vista) {
        const docente = await this.findById(id);
        return this.repository.obtenerDetalle(docente, vista);
    }
    /**
   * Una persona solo puede tener una ficha académica vigente (docente o estudiante).
   * Si tiene la de estudiante vigente: sin `baja` se rechaza con un 409 de código estable;
   * con `baja` se da de baja (retirado) y se devuelve cómo deshacerlo si la creación falla.
   */ async liberarFichaEstudiante(personaId, baja, actorId, ip) {
        const estudiante = await this.estudiantesRepository.findByPersonaId(personaId);
        if (!estudiante || !(0, _fichaacademicautil.esFichaVigente)("estudiante", estudiante.estado)) return null;
        if (!baja) {
            throw (0, _fichaacademicautil.conflictoFichaVigente)("docente", {
                tipo: "estudiante",
                id: estudiante.id,
                codigo: estudiante.codigo,
                estado: estudiante.estado
            });
        }
        if (await this.estudiantesRepository.contarMatriculasActivas(estudiante.id) > 0) {
            throw (0, _fichaacademicautil.conflictoConDependencias)(_fichaacademicautil.FICHA_MESSAGES.ESTUDIANTE_CON_MATRICULA);
        }
        await this.estudiantesRepository.cambiarEstado(estudiante.id, "retirado");
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "estudiantes",
            registroId: estudiante.id,
            valorAnterior: {
                estado: estudiante.estado
            },
            valorNuevo: {
                estado: "retirado",
                motivo: baja.motivo,
                fechaBaja: baja.fecha ?? null,
                origen: "cambio_de_condicion_a_docente"
            },
            direccionIp: ip
        });
        return async ()=>{
            await this.estudiantesRepository.cambiarEstado(estudiante.id, "activo");
        };
    }
    async assertSinFichaDocenteVigente(personaId) {
        const existente = await this.repository.findByPersonaId(personaId);
        if (!existente) return;
        throw new _common.ConflictException(existente.estado === "cesado" ? _constants.DOCENTE_MESSAGES.PERSONA_DOCENTE_CESADO : _constants.DOCENTE_MESSAGES.PERSONA_YA_DOCENTE);
    }
    async create(dto, actorId, ip) {
        await this.catalogos.exigirDisponible("condicion_docente", dto.tipoContrato);
        // 1. Validar código único o autogenerar código institucional de 14 dígitos (YYYYMMDD + orden)
        let codigoFinal = dto.codigo?.trim();
        if (codigoFinal) {
            const existingCodigo = await this.repository.findByCodigo(codigoFinal);
            if (existingCodigo) {
                throw new _common.ConflictException(_constants.DOCENTE_MESSAGES.CODIGO_DUPLICADO);
            }
        } else {
            codigoFinal = await this.repository.generarSiguienteCodigo();
        }
        dto.codigo = codigoFinal;
        // 2. Validar persona y unicidad de ficha
        let numeroDocumento;
        if (dto.personaId) {
            const persona = await this.personasRepository.findById(dto.personaId);
            if (!persona) {
                throw new _common.NotFoundException("Persona seleccionada no encontrada en el padrón.");
            }
            numeroDocumento = persona.numeroDocumento;
            await this.assertSinFichaDocenteVigente(dto.personaId);
        } else if (dto.nuevaPersona) {
            numeroDocumento = dto.nuevaPersona.numeroDocumento.trim();
            const existingDoc = await this.personasRepository.findByDocumento(dto.nuevaPersona.tipoDocumento, numeroDocumento);
            if (existingDoc) {
                // Si ya existe la persona por documento, verificar si ya tiene ficha docente
                await this.assertSinFichaDocenteVigente(existingDoc.id);
                // Asignar el personaId existente para reutilizarla
                dto.personaId = existingDoc.id;
                dto.nuevaPersona = undefined;
            }
        } else {
            throw new _common.BadRequestException("Debe indicar una persona existente o los datos para crearla.");
        }
        // 3. Resolver cargo docente
        let cargoId = dto.cargoId;
        if (!cargoId) {
            const cargoDefault = await this.cargosRepository.findByName(_constants.CARGO_DOCENTE_DEFAULT);
            if (!cargoDefault) {
                throw new _common.NotFoundException(_constants.DOCENTE_MESSAGES.CARGO_NOT_FOUND);
            }
            cargoId = cargoDefault.id;
        } else {
            const cargo = await this.cargosRepository.findById(cargoId);
            if (!cargo) {
                throw new _common.NotFoundException(_constants.DOCENTE_MESSAGES.CARGO_NOT_FOUND);
            }
        }
        // 4. Resolver rol Docente
        const rolDocente = await this.rolesRepository.findByName(_constants.ROL_DOCENTE_DEFAULT);
        if (!rolDocente) {
            throw new _common.NotFoundException(_constants.DOCENTE_MESSAGES.ROL_NOT_FOUND);
        }
        // 5. Generar credenciales de marcación y contraseña temporal si aplica
        const pinPlano = (0, _utils1.generateCredencialPin)();
        const pinHash = (0, _utils.hashSha256)(pinPlano);
        const codigoCredencial = (0, _utils1.generateCodigoCredencial)(numeroDocumento);
        const tempPassword = (0, _passwordgeneratorutil.generateTemporaryPassword)(10);
        const contrasenaHash = await (0, _utils.hashPassword)(tempPassword);
        // 5b. Liberar la ficha de estudiante vigente (si la hay y se pidió la baja)
        const deshacerBaja = dto.personaId ? await this.liberarFichaEstudiante(dto.personaId, dto.darBajaFichaActual, actorId, ip) : null;
        let created;
        try {
            created = await this.repository.create({
                dto,
                actorId,
                cargoId,
                rolId: rolDocente.id,
                pinPlano,
                pinHash,
                codigoCredencial,
                tempPassword,
                contrasenaHash
            });
        } catch (error) {
            if (deshacerBaja) {
                await deshacerBaja().catch((e)=>this.logger.error(`No se pudo revertir la baja de la ficha de estudiante: ${String(e)}`));
            }
            throw error;
        }
        // 6. Auditoría inmutable
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "docentes",
            registroId: created.docente.id,
            valorNuevo: {
                codigo: created.docente.codigo,
                personaId: created.docente.personaId,
                nombreCompleto: created.docente.persona.nombreCompleto,
                tipoContrato: created.docente.tipoContrato,
                jornadaHoras: created.docente.jornadaHoras,
                fechaIngreso: created.docente.fechaIngreso,
                estado: created.docente.estado,
                credencial: codigoCredencial
            },
            direccionIp: ip
        });
        return created;
    }
    async update(id, dto, actorId, ip) {
        const existing = await this.findById(id);
        if (dto.fechaIngreso || dto.fechaCese) {
            (0, _utils1.validarFechasDocente)(dto.fechaIngreso ?? existing.fechaIngreso, dto.fechaCese ?? existing.fechaCese);
        }
        if (dto.tipoContrato) {
            await this.catalogos.exigirDisponible("condicion_docente", dto.tipoContrato, existing.tipoContrato);
        }
        const updated = await this.repository.update(id, dto);
        if (!updated) {
            throw new _common.NotFoundException(_constants.DOCENTE_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "docentes",
            registroId: id,
            valorAnterior: {
                especialidad: existing.especialidad,
                tituloProfesional: existing.tituloProfesional,
                tipoContrato: existing.tipoContrato,
                jornadaHoras: existing.jornadaHoras,
                fechaIngreso: existing.fechaIngreso,
                fechaCese: existing.fechaCese,
                estado: existing.estado
            },
            valorNuevo: {
                ...dto
            },
            direccionIp: ip
        });
        return updated;
    }
    async cesar(id, dto, actorId, ip) {
        const existing = await this.findById(id);
        if (existing.estado === "cesado") {
            throw new _common.BadRequestException(_constants.DOCENTE_MESSAGES.ALREADY_CESADO);
        }
        (0, _utils1.validarFechasDocente)(existing.fechaIngreso, dto.fechaCese);
        if (await this.repository.contarCargaVigente(id) > 0) {
            throw (0, _fichaacademicautil.conflictoConDependencias)(_fichaacademicautil.FICHA_MESSAGES.DOCENTE_CON_CARGA);
        }
        const result = await this.repository.cesar(id, dto.fechaCese, actorId);
        if (!result) {
            throw new _common.NotFoundException(_constants.DOCENTE_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "docentes",
            registroId: id,
            valorAnterior: {
                estado: existing.estado,
                fechaCese: existing.fechaCese
            },
            valorNuevo: {
                estado: "cesado",
                fechaCese: dto.fechaCese,
                motivo: dto.motivo,
                mantuvoCuentaActiva: result.mantuvoCuentaActiva
            },
            direccionIp: ip
        });
        const message = result.mantuvoCuentaActiva ? "Docente cesado. Su cuenta sigue activa porque cuenta con otras fichas activas (ej. apoderado)." : _constants.DOCENTE_MESSAGES.CESADO_SUCCESS;
        return {
            docente: result.docente,
            message
        };
    }
    async reactivar(id, actorId, ip) {
        const existing = await this.findById(id);
        if (existing.estado !== "cesado") {
            throw new _common.BadRequestException(_fichaacademicautil.FICHA_MESSAGES.DOCENTE_NO_CESADO);
        }
        // La otra ficha debe estar de baja para poder reactivar esta
        const estudiante = await this.estudiantesRepository.findByPersonaId(existing.personaId);
        if (estudiante && (0, _fichaacademicautil.esFichaVigente)("estudiante", estudiante.estado)) {
            throw (0, _fichaacademicautil.conflictoFichaVigente)("docente", {
                tipo: "estudiante",
                id: estudiante.id,
                codigo: estudiante.codigo,
                estado: estudiante.estado
            });
        }
        const docente = await this.repository.reactivar(id, actorId);
        if (!docente) {
            throw new _common.NotFoundException(_constants.DOCENTE_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "docentes",
            registroId: id,
            valorAnterior: {
                estado: existing.estado,
                fechaCese: existing.fechaCese
            },
            valorNuevo: {
                estado: "activo",
                fechaCese: null,
                origen: "reactivacion"
            },
            direccionIp: ip
        });
        return {
            docente,
            message: _fichaacademicautil.FICHA_MESSAGES.DOCENTE_REACTIVADO
        };
    }
    constructor(repository, personasRepository, cargosRepository, rolesRepository, auditService, estudiantesRepository, catalogos){
        this.repository = repository;
        this.personasRepository = personasRepository;
        this.cargosRepository = cargosRepository;
        this.rolesRepository = rolesRepository;
        this.auditService = auditService;
        this.estudiantesRepository = estudiantesRepository;
        this.catalogos = catalogos;
        this.logger = new _common.Logger(DocentesService.name);
    }
};
DocentesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _docentesrepository.DocentesRepository === "undefined" ? Object : _docentesrepository.DocentesRepository,
        typeof _personasrepository.PersonasRepository === "undefined" ? Object : _personasrepository.PersonasRepository,
        typeof _cargosrepository.CargosRepository === "undefined" ? Object : _cargosrepository.CargosRepository,
        typeof _rolesrepository.RolesRepository === "undefined" ? Object : _rolesrepository.RolesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _estudiantesrepository.EstudiantesRepository === "undefined" ? Object : _estudiantesrepository.EstudiantesRepository,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], DocentesService);

//# sourceMappingURL=docentes.service.js.map