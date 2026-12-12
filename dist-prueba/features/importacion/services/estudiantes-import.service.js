"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstudiantesImportService", {
    enumerable: true,
    get: function() {
        return EstudiantesImportService;
    }
});
const _common = require("@nestjs/common");
const _estudiantesrepository = require("../../estudiantes/repositories/estudiantes.repository");
const _estudiantesservice = require("../../estudiantes/estudiantes.service");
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
let EstudiantesImportService = class EstudiantesImportService {
    async analizar(ctx) {
        const { numeroFila, datos, personaExistente, codigosEnLote } = ctx;
        const codigoSiagie = (0, _utils.getStr)(datos, "codigoSiagie", "codigo_siagie", "codigo");
        if (!codigoSiagie) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: "El código SIAGIE es obligatorio."
            };
        }
        if (codigosEnLote.has(codigoSiagie)) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: "Código SIAGIE duplicado en el mismo archivo."
            };
        }
        codigosEnLote.add(codigoSiagie);
        const estudianteExistente = await this.estudiantesRepository.findByCodigo(codigoSiagie);
        if (estudianteExistente) {
            return {
                numeroFila,
                datos,
                estado: "ya_registrada",
                accion: "omitir",
                mensaje: _constants.IMPORTACION_MESSAGES.YA_REGISTRADO("estudiante")
            };
        }
        const validacion = (0, _utils.validarCamposEstudianteFila)(datos);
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
            const estudiantePorPersona = await this.estudiantesRepository.findByPersonaId(personaExistente.id);
            if (estudiantePorPersona) {
                return {
                    numeroFila,
                    datos,
                    estado: "ya_registrada",
                    accion: "omitir",
                    mensaje: _constants.IMPORTACION_MESSAGES.YA_REGISTRADO("estudiante")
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
        const codigoSiagie = (0, _utils.getStr)(datos, "codigoSiagie", "codigo_siagie", "codigo");
        const fechaIngreso = (0, _utils.parsearFechaIngreso)(datos);
        const tieneDiscapacidad = (0, _utils.normalizarSiNo)((0, _utils.getStr)(datos, "tieneDiscapacidad")) ?? false;
        const estadoRaw = (0, _utils.getOptStr)(datos, "estado")?.toLowerCase();
        const estado = estadoRaw === "retirado" || estadoRaw === "trasladado" || estadoRaw === "egresado" ? estadoRaw : "activo";
        const created = await this.estudiantesService.create({
            personaId: personaExistente?.id,
            nuevaPersona: personaExistente ? undefined : basePersona,
            codigo: codigoSiagie,
            fechaIngreso,
            lenguaMaterna: (0, _utils.getOptStr)(datos, "lenguaMaterna", "lengua_materna"),
            religion: (0, _utils.getOptStr)(datos, "religion"),
            tieneDiscapacidad,
            detalleDiscapacidad: tieneDiscapacidad ? (0, _utils.getOptStr)(datos, "detalleDiscapacidad", "detalle_discapacidad") : undefined,
            estado
        }, actorId, ip);
        return {
            credencial: (0, _utils.construirCredencialEmitida)({
                nombreCompleto: created.estudiante.persona.nombreCompleto,
                numeroDocumento: basePersona.numeroDocumento,
                tipoRol: "Estudiante",
                nombreUsuario: created.estudiante.usuario?.nombreUsuario || codigoSiagie,
                tempPassword: created.tempPassword || undefined,
                codigoCredencial: created.credencial.codigo,
                pin: created.credencial.pin
            })
        };
    }
    constructor(estudiantesRepository, estudiantesService){
        this.estudiantesRepository = estudiantesRepository;
        this.estudiantesService = estudiantesService;
    }
};
EstudiantesImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _estudiantesrepository.EstudiantesRepository === "undefined" ? Object : _estudiantesrepository.EstudiantesRepository,
        typeof _estudiantesservice.EstudiantesService === "undefined" ? Object : _estudiantesservice.EstudiantesService
    ])
], EstudiantesImportService);

//# sourceMappingURL=estudiantes-import.service.js.map