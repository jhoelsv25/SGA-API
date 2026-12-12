"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstudiantesService", {
    enumerable: true,
    get: function() {
        return EstudiantesService;
    }
});
const _marcacionreglasutil = require("../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _utils = require("../../common/utils");
const _ocrservice = require("../../core/ocr/ocr.service");
const _cargosrepository = require("../cargos/repositories/cargos.repository");
const _docentesrepository = require("../docentes/repositories/docentes.repository");
const _utils1 = require("../docentes/utils");
const _personasrepository = require("../personas/repositories/personas.repository");
const _fichaacademicautil = require("../personas/utils/ficha-academica.util");
const _rolesrepository = require("../roles/repositories/roles.repository");
const _constants = require("./constants");
const _prompts = require("./prompts");
const _estudiantesrepository = require("./repositories/estudiantes.repository");
const _utils2 = require("./utils");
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
let EstudiantesService = class EstudiantesService {
    async extraerDatosDocumentoOcr(archivo, actorId, ip) {
        if (!archivo) {
            throw new _common.BadRequestException("Debe adjuntar una imagen o PDF del documento.");
        }
        if (!this.ocrService) {
            throw new _common.ServiceUnavailableException("El servicio OCR no está disponible.");
        }
        const resultado = await this.ocrService.extraerDatos({
            archivo: {
                contenido: archivo.buffer,
                mimeType: archivo.mimetype
            },
            instruccion: _prompts.INSTRUCCION_OCR_DOCUMENTO_ESTUDIANTE
        });
        await this.auditService.log({
            ...actorId ? {
                usuarioId: actorId
            } : {},
            accion: "crear",
            tabla: "estudiantes_ocr",
            valorNuevo: {
                estrategia: resultado.estrategia,
                mimeType: archivo.mimetype,
                bytes: archivo.size
            },
            direccionIp: ip
        });
        return {
            dni: resultado.datos.dni ?? null,
            apellidoPaterno: resultado.datos.apellidoPaterno ?? null,
            apellidoMaterno: resultado.datos.apellidoMaterno ?? null,
            nombres: resultado.datos.nombres ?? null,
            fechaNacimiento: resultado.datos.fechaNacimiento ?? null,
            sexo: resultado.datos.sexo ?? null,
            estrategia: resultado.estrategia
        };
    }
    /**
   * Una persona solo puede tener una ficha académica vigente (docente o estudiante).
   * Si tiene la de docente vigente: sin `baja` se rechaza con un 409 de código estable;
   * con `baja` se cesa al docente y se devuelve cómo deshacerlo si la creación falla.
   */ async liberarFichaDocente(personaId, baja, actorId, ip) {
        const docente = await this.docentesRepository.findByPersonaId(personaId);
        if (!docente || !(0, _fichaacademicautil.esFichaVigente)("docente", docente.estado)) return null;
        if (!baja) {
            throw (0, _fichaacademicautil.conflictoFichaVigente)("estudiante", {
                tipo: "docente",
                id: docente.id,
                codigo: docente.codigo,
                estado: docente.estado
            });
        }
        if (await this.docentesRepository.contarCargaVigente(docente.id) > 0) {
            throw (0, _fichaacademicautil.conflictoConDependencias)(_fichaacademicautil.FICHA_MESSAGES.DOCENTE_CON_CARGA);
        }
        const fechaCese = baja.fecha ?? (0, _marcacionreglasutil.fechaEnColegio)();
        (0, _utils1.validarFechasDocente)(docente.fechaIngreso, fechaCese);
        await this.docentesRepository.cesar(docente.id, fechaCese, actorId);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "docentes",
            registroId: docente.id,
            valorAnterior: {
                estado: docente.estado,
                fechaCese: docente.fechaCese
            },
            valorNuevo: {
                estado: "cesado",
                fechaCese,
                motivo: baja.motivo,
                origen: "cambio_de_condicion_a_estudiante"
            },
            direccionIp: ip
        });
        return async ()=>{
            await this.docentesRepository.reactivar(docente.id, actorId);
        };
    }
    async assertSinFichaEstudianteVigente(personaId) {
        const existente = await this.repository.findByPersonaId(personaId);
        if (!existente) return;
        throw new _common.ConflictException(existente.estado === "activo" ? _constants.ESTUDIANTE_MESSAGES.PERSONA_YA_ESTUDIANTE : _constants.ESTUDIANTE_MESSAGES.PERSONA_ESTUDIANTE_DE_BAJA);
    }
    async findAll(query) {
        return this.repository.findAll(query);
    }
    async obtenerResumen(query) {
        return this.repository.obtenerResumen(query);
    }
    async findById(id) {
        const estudiante = await this.repository.findById(id);
        if (!estudiante) {
            throw new _common.NotFoundException(_constants.ESTUDIANTE_MESSAGES.NOT_FOUND);
        }
        return estudiante;
    }
    async create(dto, actorId, ip) {
        // 1. Validar código único de estudiante (Código SIAGIE)
        const existingCodigo = await this.repository.findByCodigo(dto.codigo);
        if (existingCodigo) {
            throw new _common.ConflictException(_constants.ESTUDIANTE_MESSAGES.CODIGO_DUPLICADO);
        }
        // 2. Validar detalle de discapacidad
        (0, _utils2.validarDiscapacidadEstudiante)(dto.tieneDiscapacidad, dto.detalleDiscapacidad);
        // 3. Validar persona y unicidad de ficha
        let numeroDocumentoInicial;
        if (dto.personaId) {
            const persona = await this.personasRepository.findById(dto.personaId);
            if (!persona) {
                throw new _common.NotFoundException("Persona seleccionada no encontrada en el padrón.");
            }
            await this.assertSinFichaEstudianteVigente(dto.personaId);
            numeroDocumentoInicial = persona.numeroDocumento.trim();
        } else if (dto.nuevaPersona) {
            (0, _utils2.validarFechaNacimiento)(dto.nuevaPersona.fechaNacimiento);
            numeroDocumentoInicial = dto.nuevaPersona.numeroDocumento.trim();
            const existingDoc = await this.personasRepository.findByDocumento(dto.nuevaPersona.tipoDocumento, numeroDocumentoInicial);
            if (existingDoc) {
                await this.assertSinFichaEstudianteVigente(existingDoc.id);
                dto.personaId = existingDoc.id;
                dto.nuevaPersona = undefined;
            }
        } else {
            throw new _common.BadRequestException("Debe indicar una persona existente o los datos para registrarla.");
        }
        // 4. Resolver cargo Estudiante
        const cargoEstudiante = await this.cargosRepository.findByName(_constants.CARGO_ESTUDIANTE_DEFAULT);
        if (!cargoEstudiante) {
            throw new _common.NotFoundException(_constants.ESTUDIANTE_MESSAGES.CARGO_NOT_FOUND);
        }
        // 5. Resolver rol Estudiante
        const rolEstudiante = await this.rolesRepository.findByName(_constants.ROL_ESTUDIANTE_DEFAULT);
        if (!rolEstudiante) {
            throw new _common.NotFoundException(_constants.ESTUDIANTE_MESSAGES.ROL_NOT_FOUND);
        }
        // 6. Generar credenciales de marcación y contraseña temporal inicial (DNI del estudiante)
        const pinPlano = (0, _utils2.generateCredencialPin)();
        const pinHash = (0, _utils.hashSha256)(pinPlano);
        const codigoCredencial = (0, _utils2.generateCodigoCredencial)(dto.codigo);
        const tempPassword = numeroDocumentoInicial;
        const contrasenaHash = await (0, _utils.hashPassword)(tempPassword);
        // 6b. Liberar la ficha de docente vigente (si la hay y se pidió la baja)
        const deshacerBaja = dto.personaId ? await this.liberarFichaDocente(dto.personaId, dto.darBajaFichaActual, actorId, ip) : null;
        let created;
        try {
            created = await this.repository.create({
                dto,
                actorId,
                cargoId: cargoEstudiante.id,
                rolId: rolEstudiante.id,
                pinPlano,
                pinHash,
                codigoCredencial,
                tempPassword,
                contrasenaHash
            });
        } catch (error) {
            if (deshacerBaja) {
                await deshacerBaja().catch((e)=>this.logger.error(`No se pudo revertir el cese de la ficha de docente: ${String(e)}`));
            }
            throw error;
        }
        // 7. Auditoría inmutable
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "estudiantes",
            registroId: created.estudiante.id,
            valorNuevo: {
                codigo: created.estudiante.codigo,
                personaId: created.estudiante.personaId,
                nombreCompleto: created.estudiante.persona.nombreCompleto,
                fechaIngreso: created.estudiante.fechaIngreso,
                estado: created.estudiante.estado,
                credencial: codigoCredencial
            },
            direccionIp: ip
        });
        return created;
    }
    async update(id, dto, actorId, ip) {
        const actual = await this.findById(id);
        // Validar discapacidad
        const tieneDiscapacidadFinal = dto.tieneDiscapacidad !== undefined ? dto.tieneDiscapacidad : actual.tieneDiscapacidad;
        const detalleDiscapacidadFinal = dto.detalleDiscapacidad !== undefined ? dto.detalleDiscapacidad : actual.detalleDiscapacidad;
        (0, _utils2.validarDiscapacidadEstudiante)(tieneDiscapacidadFinal, detalleDiscapacidadFinal);
        const updated = await this.repository.update(id, dto);
        if (!updated) {
            throw new _common.NotFoundException(_constants.ESTUDIANTE_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "estudiantes",
            registroId: id,
            valorAnterior: {
                fechaIngreso: actual.fechaIngreso,
                lenguaMaterna: actual.lenguaMaterna,
                religion: actual.religion,
                tieneDiscapacidad: actual.tieneDiscapacidad,
                detalleDiscapacidad: actual.detalleDiscapacidad,
                grupoSanguineo: actual.grupoSanguineo,
                alergias: actual.alergias,
                condicionesMedicas: actual.condicionesMedicas,
                seguroSalud: actual.seguroSalud,
                estado: actual.estado
            },
            valorNuevo: {
                fechaIngreso: updated.fechaIngreso,
                lenguaMaterna: updated.lenguaMaterna,
                religion: updated.religion,
                tieneDiscapacidad: updated.tieneDiscapacidad,
                detalleDiscapacidad: updated.detalleDiscapacidad,
                grupoSanguineo: updated.grupoSanguineo,
                alergias: updated.alergias,
                condicionesMedicas: updated.condicionesMedicas,
                seguroSalud: updated.seguroSalud,
                estado: updated.estado
            },
            direccionIp: ip
        });
        return updated;
    }
    async delete(id, actorId, ip) {
        const actual = await this.findById(id);
        const deleted = await this.repository.delete(id, actorId);
        if (!deleted) {
            throw new _common.NotFoundException(_constants.ESTUDIANTE_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: "estudiantes",
            registroId: id,
            valorAnterior: {
                codigo: actual.codigo,
                personaId: actual.personaId,
                nombreCompleto: actual.persona.nombreCompleto,
                estado: actual.estado
            },
            direccionIp: ip
        });
        return {
            message: _constants.ESTUDIANTE_MESSAGES.DELETED_SUCCESS
        };
    }
    /** Baja lógica de la ficha de estudiante (estado 'retirado'). Bloquea si tiene matrícula activa. */ async darDeBaja(id, dto, actorId, ip) {
        const actual = await this.findById(id);
        if (!(0, _fichaacademicautil.esFichaVigente)("estudiante", actual.estado)) {
            throw new _common.BadRequestException("La ficha del estudiante ya está dada de baja.");
        }
        if (await this.repository.contarMatriculasActivas(id) > 0) {
            throw (0, _fichaacademicautil.conflictoConDependencias)(_fichaacademicautil.FICHA_MESSAGES.ESTUDIANTE_CON_MATRICULA);
        }
        const estudiante = await this.repository.cambiarEstado(id, "retirado");
        if (!estudiante) {
            throw new _common.NotFoundException(_constants.ESTUDIANTE_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "estudiantes",
            registroId: id,
            valorAnterior: {
                estado: actual.estado
            },
            valorNuevo: {
                estado: "retirado",
                motivo: dto.motivo,
                fechaBaja: dto.fecha ?? null
            },
            direccionIp: ip
        });
        return {
            estudiante,
            message: _fichaacademicautil.FICHA_MESSAGES.ESTUDIANTE_DE_BAJA
        };
    }
    /** Reactiva un estudiante retirado o trasladado, si la persona no tiene ficha de docente vigente. */ async reactivar(id, actorId, ip) {
        const actual = await this.findById(id);
        if (actual.estado === "egresado") {
            throw new _common.BadRequestException(_fichaacademicautil.FICHA_MESSAGES.ESTUDIANTE_EGRESADO);
        }
        if (actual.estado === "activo") {
            throw new _common.BadRequestException(_fichaacademicautil.FICHA_MESSAGES.ESTUDIANTE_NO_DE_BAJA);
        }
        const docente = await this.docentesRepository.findByPersonaId(actual.personaId);
        if (docente && (0, _fichaacademicautil.esFichaVigente)("docente", docente.estado)) {
            throw (0, _fichaacademicautil.conflictoFichaVigente)("estudiante", {
                tipo: "docente",
                id: docente.id,
                codigo: docente.codigo,
                estado: docente.estado
            });
        }
        const estudiante = await this.repository.cambiarEstado(id, "activo");
        if (!estudiante) {
            throw new _common.NotFoundException(_constants.ESTUDIANTE_MESSAGES.NOT_FOUND);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "estudiantes",
            registroId: id,
            valorAnterior: {
                estado: actual.estado
            },
            valorNuevo: {
                estado: "activo",
                origen: "reactivacion"
            },
            direccionIp: ip
        });
        return {
            estudiante,
            message: _fichaacademicautil.FICHA_MESSAGES.ESTUDIANTE_REACTIVADO
        };
    }
    constructor(repository, personasRepository, cargosRepository, rolesRepository, auditService, docentesRepository, ocrService){
        this.repository = repository;
        this.personasRepository = personasRepository;
        this.cargosRepository = cargosRepository;
        this.rolesRepository = rolesRepository;
        this.auditService = auditService;
        this.docentesRepository = docentesRepository;
        this.ocrService = ocrService;
        this.logger = new _common.Logger(EstudiantesService.name);
    }
};
EstudiantesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _estudiantesrepository.EstudiantesRepository === "undefined" ? Object : _estudiantesrepository.EstudiantesRepository,
        typeof _personasrepository.PersonasRepository === "undefined" ? Object : _personasrepository.PersonasRepository,
        typeof _cargosrepository.CargosRepository === "undefined" ? Object : _cargosrepository.CargosRepository,
        typeof _rolesrepository.RolesRepository === "undefined" ? Object : _rolesrepository.RolesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _docentesrepository.DocentesRepository === "undefined" ? Object : _docentesrepository.DocentesRepository,
        typeof _ocrservice.OcrService === "undefined" ? Object : _ocrservice.OcrService
    ])
], EstudiantesService);

//# sourceMappingURL=estudiantes.service.js.map