"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApoderadosImportService", {
    enumerable: true,
    get: function() {
        return ApoderadosImportService;
    }
});
const _catalogosservice = require("../../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _apoderadosservice = require("../../apoderados/apoderados.service");
const _estudiantesrepository = require("../../estudiantes/repositories/estudiantes.repository");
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
let ApoderadosImportService = class ApoderadosImportService {
    /** Códigos de parentesco que hoy se pueden registrar. */ async parentescos() {
        const valores = await this.catalogos.valores("parentesco");
        return valores.filter((v)=>v.disponible).map((v)=>v.codigo);
    }
    async analizar(ctx) {
        const { numeroFila, datos, personaExistente, principalesPorEstudiante } = ctx;
        const codigoSiagieEstudiante = (0, _utils.getStr)(datos, "codigoSiagieEstudiante", "codigo_siagie_estudiante");
        if (!codigoSiagieEstudiante) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: "El código SIAGIE del estudiante es obligatorio."
            };
        }
        const estudiante = await this.estudiantesRepository.findByCodigo(codigoSiagieEstudiante);
        if (!estudiante) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: _constants.IMPORTACION_MESSAGES.ESTUDIANTE_NO_EXISTE
            };
        }
        const validacion = (0, _utils.validarCamposApoderadoFila)(datos, await this.parentescos());
        if (!validacion.esValida) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: validacion.mensaje
            };
        }
        const esPrincipal = (0, _utils.getBool)(datos, "esPrincipal", "es_principal");
        if (esPrincipal) {
            if (principalesPorEstudiante.has(codigoSiagieEstudiante)) {
                return {
                    numeroFila,
                    datos,
                    estado: "error",
                    accion: "omitir",
                    mensaje: _constants.IMPORTACION_MESSAGES.DOS_PRINCIPALES_MISMO_ESTUDIANTE
                };
            }
            principalesPorEstudiante.add(codigoSiagieEstudiante);
        }
        return {
            numeroFila,
            datos,
            estado: "valida",
            accion: personaExistente ? "reutilizar" : "crear",
            mensaje: personaExistente ? "Esta persona ya está registrada. Se vinculará como apoderado." : undefined
        };
    }
    async procesar(ctx) {
        const { datos, basePersona, personaExistente, actorId, ip } = ctx;
        const codigoSiagieEstudiante = (0, _utils.getStr)(datos, "codigoSiagieEstudiante", "codigo_siagie_estudiante");
        const estudiante = await this.estudiantesRepository.findByCodigo(codigoSiagieEstudiante);
        if (!estudiante) return null;
        const parentesco = (0, _utils.parsearParentescoApoderado)(datos, await this.parentescos());
        const esPrincipal = (0, _utils.getBool)(datos, "esPrincipal", "es_principal");
        const created = await this.apoderadosService.create({
            personaId: personaExistente?.id,
            nuevaPersona: personaExistente ? undefined : basePersona,
            estudianteId: estudiante.id,
            parentesco,
            esPrincipal,
            viveConEstudiante: true,
            autorizadoRecoger: true,
            contactoEmergencia: true
        }, actorId, ip);
        return {
            credencial: (0, _utils.construirCredencialEmitida)({
                nombreCompleto: created.apoderado.persona.nombreCompleto,
                numeroDocumento: basePersona.numeroDocumento,
                tipoRol: "Apoderado",
                nombreUsuario: created.apoderado.usuario?.nombreUsuario || basePersona.numeroDocumento,
                tempPassword: created.tempPassword || undefined
            })
        };
    }
    constructor(estudiantesRepository, apoderadosService, catalogos){
        this.estudiantesRepository = estudiantesRepository;
        this.apoderadosService = apoderadosService;
        this.catalogos = catalogos;
    }
};
ApoderadosImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _estudiantesrepository.EstudiantesRepository === "undefined" ? Object : _estudiantesrepository.EstudiantesRepository,
        typeof _apoderadosservice.ApoderadosService === "undefined" ? Object : _apoderadosservice.ApoderadosService,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], ApoderadosImportService);

//# sourceMappingURL=apoderados-import.service.js.map