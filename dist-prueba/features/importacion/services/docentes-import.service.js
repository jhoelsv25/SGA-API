"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DocentesImportService", {
    enumerable: true,
    get: function() {
        return DocentesImportService;
    }
});
const _common = require("@nestjs/common");
const _docentesrepository = require("../../docentes/repositories/docentes.repository");
const _docentesservice = require("../../docentes/docentes.service");
const _constants = require("../constants");
const _utils = require("../utils");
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
let DocentesImportService = class DocentesImportService {
    async analizar(ctx) {
        const { numeroFila, datos, personaExistente, codigosEnLote } = ctx;
        const codigoDocente = (0, _utils.getStr)(datos, "codigoDocente", "codigo_docente", "codigo", "codDocente", "cod_docente", "cod");
        if (codigoDocente) {
            if (codigosEnLote.has(codigoDocente)) {
                return {
                    numeroFila,
                    datos,
                    estado: "error",
                    accion: "omitir",
                    mensaje: "Código de docente duplicado en el mismo archivo."
                };
            }
            codigosEnLote.add(codigoDocente);
            const docenteExistente = await this.docentesRepository.findByCodigo(codigoDocente);
            if (docenteExistente) {
                return {
                    numeroFila,
                    datos,
                    estado: "ya_registrada",
                    accion: "omitir",
                    mensaje: _constants.IMPORTACION_MESSAGES.YA_REGISTRADO("docente")
                };
            }
        }
        const validacion = (0, _utils.validarCamposDocenteFila)(datos);
        if (!validacion.esValida) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: validacion.mensaje
            };
        }
        if (personaExistente) {
            const docentePorPersona = await this.docentesRepository.findByPersonaId(personaExistente.id);
            if (docentePorPersona) {
                return {
                    numeroFila,
                    datos,
                    estado: "ya_registrada",
                    accion: "omitir",
                    mensaje: _constants.IMPORTACION_MESSAGES.YA_REGISTRADO("docente")
                };
            }
            return {
                numeroFila,
                datos,
                estado: "valida",
                accion: "reutilizar",
                mensaje: "Esta persona ya está registrada. Se usarán sus datos."
            };
        }
        return {
            numeroFila,
            datos,
            estado: "valida",
            accion: "crear"
        };
    }
    async procesar(ctx) {
        const { datos, basePersona, personaExistente, actorId, ip } = ctx;
        const codigoDocente = (0, _utils.getStr)(datos, "codigoDocente", "codigo_docente", "codigo", "codDocente", "cod_docente", "cod");
        const especialidad = (0, _utils.getOptStr)(datos, "especialidad") || "Educación Secundaria";
        const tituloProfesional = (0, _utils.getOptStr)(datos, "tituloProfesional", "titulo_profesional");
        const tipoContrato = (0, _utils.parsearTipoContratoDocente)(datos);
        const jornadaHoras = (0, _utils.parsearJornadaHorasDocente)(datos);
        const fechaIngreso = (0, _utils.parsearFechaIngreso)(datos);
        const created = await this.docentesService.create({
            personaId: personaExistente?.id,
            nuevaPersona: personaExistente ? undefined : basePersona,
            codigo: codigoDocente || undefined,
            especialidad,
            tituloProfesional,
            tipoContrato,
            jornadaHoras,
            fechaIngreso
        }, actorId, ip);
        return {
            credencial: (0, _utils.construirCredencialEmitida)({
                nombreCompleto: created.docente.persona.nombreCompleto,
                numeroDocumento: basePersona.numeroDocumento,
                tipoRol: "Docente",
                nombreUsuario: created.docente.usuario?.nombreUsuario || created.docente.codigo,
                tempPassword: created.tempPassword || undefined,
                codigoCredencial: created.credencial.codigo,
                pin: created.credencial.pin
            })
        };
    }
    constructor(docentesRepository, docentesService){
        this.docentesRepository = docentesRepository;
        this.docentesService = docentesService;
    }
};
DocentesImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _docentesrepository.DocentesRepository === "undefined" ? Object : _docentesrepository.DocentesRepository,
        typeof _docentesservice.DocentesService === "undefined" ? Object : _docentesservice.DocentesService
    ])
], DocentesImportService);

//# sourceMappingURL=docentes-import.service.js.map