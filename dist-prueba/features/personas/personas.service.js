"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PersonasService", {
    enumerable: true,
    get: function() {
        return PersonasService;
    }
});
const _common = require("@nestjs/common");
const _marcacionreglasutil = require("../marcaciones/utils/marcacion-reglas.util");
const _auditservice = require("../../common/services/audit.service");
const _ocrservice = require("../../core/ocr/ocr.service");
const _cargosservice = require("../cargos/cargos.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _fichaacademicautil = require("./utils/ficha-academica.util");
const _utils = require("./utils");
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
const INSTRUCCION_OCR_DOCUMENTO_PERSONA = "Extrae los datos de identificación de este DNI o documento oficial peruano. " + "Devuelve EXCLUSIVAMENTE un JSON válido sin texto adicional con las claves exactas: " + '{"dni": string | null, "apellidoPaterno": string | null, "apellidoMaterno": string | null, ' + '"nombres": string | null, "fechaNacimiento": "YYYY-MM-DD" | null, "sexo": "M" | "F" | null}. ' + "Si algún dato no aparece con claridad, devuelve null.";
let PersonasService = class PersonasService {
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
            instruccion: INSTRUCCION_OCR_DOCUMENTO_PERSONA
        });
        await this.auditService.log({
            ...actorId ? {
                usuarioId: actorId
            } : {},
            accion: "crear",
            tabla: "personas_ocr",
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
    async findAll(query) {
        try {
            return await this.repository.findAll(query);
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    async obtenerResumen(query) {
        try {
            return await this.repository.obtenerResumen(query);
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    async findById(id) {
        try {
            const persona = await this.repository.findById(id);
            if (!persona) {
                throw new _common.NotFoundException(_constants.PERSONA_MESSAGES.NOT_FOUND);
            }
            return persona;
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    async search(queryDto) {
        try {
            const personas = await this.repository.search(queryDto);
            if (personas.length === 0) {
                return {
                    encontrada: false,
                    persona: null
                };
            }
            const persona = personas[0];
            let yaTieneFicha = false;
            let mensaje = _constants.PERSONA_MESSAGES.DOCUMENTO_DUPLICADO;
            let requiereBajaDe;
            if (queryDto.destinoFicha === "apoderado") {
                if (persona.fichas.esApoderado) {
                    yaTieneFicha = true;
                    mensaje = "Esta persona ya está registrada como apoderado.";
                }
            } else if (queryDto.destinoFicha) {
                const destino = queryDto.destinoFicha;
                const otra = destino === "docente" ? "estudiante" : "docente";
                // Si el procedure aún no devuelve el estado, se asume 'activo' cuando existe la ficha
                const estadoDocente = persona.fichas.estadoDocente ?? (persona.fichas.esDocente ? "activo" : null);
                const estadoEstudiante = persona.fichas.estadoEstudiante ?? (persona.fichas.esEstudiante ? "activo" : null);
                const estadoDestino = destino === "docente" ? estadoDocente : estadoEstudiante;
                const estadoOtra = otra === "docente" ? estadoDocente : estadoEstudiante;
                if (estadoDestino) {
                    // Ya tiene la ficha de destino: si está de baja se reactiva, no se crea otra
                    yaTieneFicha = true;
                    mensaje = (0, _fichaacademicautil.esFichaVigente)(destino, estadoDestino) ? `Esta persona ya está registrada como ${destino}.` : `Esta persona tiene una ficha de ${destino} dada de baja. Reactívela en lugar de crear una nueva.`;
                } else if (estadoOtra && (0, _fichaacademicautil.esFichaVigente)(otra, estadoOtra)) {
                    // La otra ficha está vigente: se permite continuar dándola de baja
                    requiereBajaDe = otra;
                    mensaje = `Esta persona tiene una ficha de ${otra} activa. Para registrarla como ${destino} se dará de baja esa ficha.`;
                }
            }
            return {
                encontrada: true,
                persona,
                mensaje,
                yaTieneFicha,
                requiereBajaDe
            };
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    async create(dto, actorId, ip) {
        (0, _utils.validarFechaNacimiento)(dto.fechaNacimiento);
        try {
            // Validar unicidad previa por documento
            const existingDoc = await this.repository.findByDocumento(dto.tipoDocumento, dto.numeroDocumento);
            if (existingDoc) {
                throw new _common.ConflictException(_constants.PERSONA_MESSAGES.DOCUMENTO_DUPLICADO);
            }
            // Validar unicidad previa por correo
            if (dto.correo) {
                const existingEmail = await this.repository.findByCorreo(dto.correo);
                if (existingEmail) {
                    throw new _common.ConflictException(_constants.PERSONA_MESSAGES.CORREO_DUPLICADO);
                }
            }
            const created = await this.repository.create(dto);
            await this.auditService.log({
                usuarioId: actorId,
                accion: "crear",
                tabla: "personas",
                registroId: created.id,
                valorNuevo: {
                    tipoDocumento: created.tipoDocumento,
                    numeroDocumento: created.numeroDocumento,
                    nombres: created.nombres,
                    apellidoPaterno: created.apellidoPaterno,
                    apellidoMaterno: created.apellidoMaterno,
                    esProvisional: created.esProvisional
                },
                direccionIp: ip
            });
            return created;
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    async update(id, dto, actor, ip) {
        const existing = await this.findById(id);
        (0, _utils.validarFechaNacimiento)(dto.fechaNacimiento);
        try {
            // Validar unicidad de documento si cambia
            const nuevoTipo = dto.tipoDocumento ?? existing.tipoDocumento;
            const nuevoNumero = dto.numeroDocumento ?? existing.numeroDocumento;
            if (nuevoTipo !== existing.tipoDocumento || nuevoNumero !== existing.numeroDocumento) {
                const dupDoc = await this.repository.findByDocumento(nuevoTipo, nuevoNumero, id);
                if (dupDoc) {
                    throw new _common.ConflictException(_constants.PERSONA_MESSAGES.DOCUMENTO_DUPLICADO);
                }
            }
            // Validar unicidad de correo si cambia
            if (dto.correo && dto.correo !== existing.correo) {
                const dupEmail = await this.repository.findByCorreo(dto.correo, id);
                if (dupEmail) {
                    throw new _common.ConflictException(_constants.PERSONA_MESSAGES.CORREO_DUPLICADO);
                }
            }
            // Validar regla de datos críticos (RF-007 V3)
            (0, _utils.validarDatosCriticosModificados)({
                dto,
                existing,
                actorRole: actor.role
            });
            const { motivo, ...fieldsToUpdate } = dto;
            const updated = await this.repository.update(id, fieldsToUpdate);
            if (!updated) {
                throw new _common.NotFoundException(_constants.PERSONA_MESSAGES.NOT_FOUND);
            }
            await this.auditService.log({
                usuarioId: actor.id,
                accion: "actualizar",
                tabla: "personas",
                registroId: updated.id,
                valorAnterior: {
                    tipoDocumento: existing.tipoDocumento,
                    numeroDocumento: existing.numeroDocumento,
                    nombres: existing.nombres,
                    apellidoPaterno: existing.apellidoPaterno,
                    apellidoMaterno: existing.apellidoMaterno,
                    sexo: existing.sexo,
                    fechaNacimiento: existing.fechaNacimiento
                },
                valorNuevo: {
                    ...fieldsToUpdate,
                    ...motivo ? {
                        motivo
                    } : {}
                },
                direccionIp: ip
            });
            return updated;
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    async delete(id, actorId, ip) {
        const existing = await this.findById(id);
        try {
            const { hasRelations } = await this.repository.hasActiveRelations(id);
            if (hasRelations || !existing.esProvisional) {
                throw new _common.ConflictException(_constants.PERSONA_MESSAGES.DELETE_WITH_RELATIONS_CONFLICT);
            }
            await this.repository.softDelete(id);
            await this.auditService.log({
                usuarioId: actorId,
                accion: "eliminar",
                tabla: "personas",
                registroId: id,
                valorAnterior: {
                    tipoDocumento: existing.tipoDocumento,
                    numeroDocumento: existing.numeroDocumento,
                    nombreCompleto: existing.nombreCompleto
                },
                direccionIp: ip
            });
            return {
                success: true,
                message: _constants.PERSONA_MESSAGES.DELETED_SUCCESS
            };
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    async findHistorialCritico(id) {
        await this.findById(id);
        return this.repository.findHistorialCritico(id);
    }
    /**
   * Cambia el cargo vigente de una persona (RF-002 V3, "Cambiar el cargo de una persona").
   * El cargo anterior termina con vigencia 0 y queda en el historial; el nuevo
   * sugiere roles sin retirar los que la cuenta ya tiene.
   */ async changeCargo(id, nuevoCargoId, fechaInicio, actorId, ip) {
        await this.findById(id);
        const nuevoCargo = await this.cargosService.findById(nuevoCargoId);
        const cargoActual = await this.repository.findCargoVigente(id);
        if (cargoActual?.cargoId === nuevoCargoId) {
            throw new _common.ConflictException(_constants.PERSONA_MESSAGES.CARGO_SAME);
        }
        const fecha = fechaInicio ?? (0, _marcacionreglasutil.fechaEnColegio)();
        try {
            await this.repository.changeCargo(id, nuevoCargoId, fecha, actorId);
            await this.auditService.log({
                usuarioId: actorId,
                accion: "actualizar",
                tabla: "persona_cargos",
                registroId: id,
                valorAnterior: {
                    cargoId: cargoActual?.cargoId ?? null
                },
                valorNuevo: {
                    cargoId: nuevoCargoId,
                    fechaInicio: fecha
                },
                direccionIp: ip
            });
            return {
                cargoVigente: nuevoCargo.nombre,
                rolesSugeridosIds: nuevoCargo.rolesSugeridos.map((rol)=>rol.id)
            };
        } catch (error) {
            (0, _utils.handlePersonaDatabaseError)(error, this.logger);
        }
    }
    constructor(repository, auditService, cargosService, ocrService){
        this.repository = repository;
        this.auditService = auditService;
        this.cargosService = cargosService;
        this.ocrService = ocrService;
        this.logger = new _common.Logger(PersonasService.name);
    }
};
PersonasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.PersonasRepository === "undefined" ? Object : _repositories.PersonasRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _cargosservice.CargosService === "undefined" ? Object : _cargosservice.CargosService,
        typeof _ocrservice.OcrService === "undefined" ? Object : _ocrservice.OcrService
    ])
], PersonasService);

//# sourceMappingURL=personas.service.js.map