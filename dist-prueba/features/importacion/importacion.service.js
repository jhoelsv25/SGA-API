"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionService", {
    enumerable: true,
    get: function() {
        return ImportacionService;
    }
});
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _personasrepository = require("../personas/repositories/personas.repository");
const _constants = require("./constants");
const _services = require("./services");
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
let ImportacionService = class ImportacionService {
    obtenerHandler(tipo) {
        switch(tipo){
            case _constants.TIPO_IMPORTACION.PERSONAS:
                return this.personasImportService;
            case _constants.TIPO_IMPORTACION.ESTUDIANTES:
                return this.estudiantesImportService;
            case _constants.TIPO_IMPORTACION.DOCENTES:
                return this.docentesImportService;
            case _constants.TIPO_IMPORTACION.APODERADOS:
                return this.apoderadosImportService;
            default:
                throw new _common.BadRequestException("Tipo de importación no soportado.");
        }
    }
    async previsualizarArchivo(tipo, archivo) {
        if (!archivo?.buffer || archivo.buffer.length === 0) {
            throw new _common.BadRequestException("Debe adjuntar un archivo Excel (.xlsx).");
        }
        const filas = await (0, _utils.leerFilasDesdeExcelBuffer)(archivo.buffer);
        return this.previsualizar({
            tipo,
            filas
        });
    }
    async previsualizar(dto) {
        if (!dto.filas || dto.filas.length === 0) {
            throw new _common.BadRequestException(_constants.IMPORTACION_MESSAGES.SIN_FILAS);
        }
        if (dto.filas.length > _constants.IMPORTACION_MAX_FILAS) {
            throw new _common.BadRequestException(_constants.IMPORTACION_MESSAGES.LIMITE_FILAS_SUPERADO);
        }
        if (dto.tipo === _constants.TIPO_IMPORTACION.MATRICULAS || dto.tipo === _constants.TIPO_IMPORTACION.CARGA_ACADEMICA || dto.tipo === _constants.TIPO_IMPORTACION.HORARIOS) {
            const anioId = this.anioLectivoCls?.id();
            const resultado = await this.previsualizarAcademico(dto.tipo, dto.filas, anioId);
            let loteId;
            if (resultado.validasCount > 0) {
                const filasValidas = resultado.filasAnalizadas.filter((f)=>f.estado === "valida").map((f)=>f.datos);
                loteId = await this.loteTemporalSvc.guardarLote(dto.tipo, filasValidas);
            }
            return {
                loteId,
                totalFilas: dto.filas.length,
                validasCount: resultado.validasCount,
                omitidasCount: resultado.omitidasCount,
                erroresCount: resultado.erroresCount,
                filas: resultado.filasAnalizadas
            };
        }
        const handler = this.obtenerHandler(dto.tipo);
        const filasAnalizadas = [];
        const codigosEnLote = new Set();
        const principalesPorEstudiante = new Set();
        const cachePersonas = new Map();
        let validasCount = 0;
        let omitidasCount = 0;
        let erroresCount = 0;
        for(let i = 0; i < dto.filas.length; i++){
            const filaRaw = dto.filas[i];
            const fila = Array.isArray(filaRaw) ? Object.assign({}, filaRaw) : filaRaw;
            const numeroFila = i + 2;
            const analizada = await this.analizarFila(handler, fila, numeroFila, codigosEnLote, principalesPorEstudiante, cachePersonas);
            filasAnalizadas.push(analizada);
            if (analizada.estado === "valida") validasCount++;
            else if (analizada.estado === "ya_registrada") omitidasCount++;
            else if (analizada.estado === "error") erroresCount++;
        }
        let loteId;
        if (validasCount > 0) {
            const filasValidas = filasAnalizadas.filter((f)=>f.estado === "valida").map((f)=>f.datos);
            loteId = await this.loteTemporalSvc.guardarLote(dto.tipo, filasValidas);
        }
        return {
            loteId,
            totalFilas: dto.filas.length,
            validasCount,
            omitidasCount,
            erroresCount,
            filas: filasAnalizadas
        };
    }
    async previsualizarAcademico(tipo, filas, anioId) {
        if (tipo === _constants.TIPO_IMPORTACION.MATRICULAS) {
            if (!this.matriculasImportService) {
                throw new _common.BadRequestException("El servicio de importación de matrículas no está disponible.");
            }
            return this.matriculasImportService.previsualizarFilas(filas, anioId);
        }
        if (tipo === _constants.TIPO_IMPORTACION.CARGA_ACADEMICA) {
            if (!this.cargaAcademicaImportService) {
                throw new _common.BadRequestException("El servicio de importación de carga académica no está disponible.");
            }
            return this.cargaAcademicaImportService.previsualizarFilas(filas, anioId);
        }
        if (!this.horariosImportService) {
            throw new _common.BadRequestException("El servicio de importación de horarios no está disponible.");
        }
        return this.horariosImportService.previsualizarFilas(filas, anioId);
    }
    async buscarPersonaCacheada(tipoDocumento, numeroDocumento, cache) {
        const clave = `${tipoDocumento}:${numeroDocumento}`;
        if (cache && cache.has(clave)) return cache.get(clave) ?? null;
        const persona = await this.personasRepository.findByDocumento(tipoDocumento, numeroDocumento);
        if (cache) cache.set(clave, persona);
        return persona;
    }
    async analizarFila(handler, datos, numeroFila, codigosEnLote, principalesPorEstudiante, cachePersonas) {
        const validacion = (0, _utils.validarPersonaFila)(datos);
        if (!validacion.esValida) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: validacion.mensaje
            };
        }
        const personaExistente = await this.buscarPersonaCacheada(validacion.tipoDocumento, validacion.numeroDocumento, cachePersonas);
        return handler.analizar({
            numeroFila,
            datos,
            personaExistente,
            codigosEnLote,
            principalesPorEstudiante
        });
    }
    async ejecutar(dto, actorId, ip) {
        const filas = dto.loteId ? await this.loteTemporalSvc.recuperarLote(dto.loteId, dto.tipo) : dto.filas ?? [];
        if (filas.length === 0) throw new _common.BadRequestException(_constants.IMPORTACION_MESSAGES.SIN_FILAS);
        if (filas.length > _constants.IMPORTACION_MAX_FILAS) {
            throw new _common.BadRequestException(_constants.IMPORTACION_MESSAGES.LIMITE_FILAS_SUPERADO);
        }
        const payloadDto = {
            tipo: dto.tipo,
            filas
        };
        const anioAcademicoId = this.anioLectivoCls?.id();
        const job = await this.importacionQueue.add("procesar-lote", {
            dto: payloadDto,
            actorId,
            ip,
            anioAcademicoId
        }, {
            attempts: 1,
            removeOnComplete: _queuesconstants.RETENCION_JOBS_CONSULTABLES,
            removeOnFail: _queuesconstants.RETENCION_JOBS_CONSULTABLES
        });
        return {
            jobId: String(job.id),
            estado: "en_cola",
            mensaje: "Importación masiva iniciada en segundo plano con BullMQ."
        };
    }
    consultarEstadoJob(jobId) {
        return this.trabajosSvc.consultarEstadoJob(jobId);
    }
    streamProgresoJob(jobId) {
        return this.trabajosSvc.streamProgresoJob(jobId);
    }
    async procesarFilaAcademica(tipo, fila, anioAcademicoId, actorId, ip) {
        if (tipo === _constants.TIPO_IMPORTACION.MATRICULAS) {
            if (!this.matriculasImportService) {
                throw new _common.BadRequestException("El servicio de importación de matrículas no está disponible.");
            }
            return this.matriculasImportService.procesarFila(fila, anioAcademicoId, actorId, ip);
        }
        if (tipo === _constants.TIPO_IMPORTACION.CARGA_ACADEMICA) {
            if (!this.cargaAcademicaImportService) {
                throw new _common.BadRequestException("El servicio de importación de carga académica no está disponible.");
            }
            return this.cargaAcademicaImportService.procesarFila(fila, anioAcademicoId, actorId, ip);
        }
        if (!this.horariosImportService) {
            throw new _common.BadRequestException("El servicio de importación de horarios no está disponible.");
        }
        return this.horariosImportService.procesarFila(fila, actorId, ip);
    }
    async ejecutarProcesoLote(dto, actorId, ip, job, anioAcademicoId) {
        const esAcademico = dto.tipo === _constants.TIPO_IMPORTACION.MATRICULAS || dto.tipo === _constants.TIPO_IMPORTACION.CARGA_ACADEMICA || dto.tipo === _constants.TIPO_IMPORTACION.HORARIOS;
        const handler = esAcademico ? null : this.obtenerHandler(dto.tipo);
        const credencialesEmitidas = [];
        let importadosCount = 0;
        let omitidosCount = 0;
        const filas = dto.filas ?? [];
        const totalFilas = filas.length;
        for(let i = 0; i < totalFilas; i++){
            const fila = filas[i];
            try {
                if (esAcademico) {
                    const ok = await this.procesarFilaAcademica(dto.tipo, fila, anioAcademicoId, actorId, ip);
                    if (ok) importadosCount++;
                    else omitidosCount++;
                } else {
                    const resultado = await this.procesarFila(handler, fila, actorId, ip);
                    if (resultado) {
                        importadosCount++;
                        if (resultado.credencial) credencialesEmitidas.push(resultado.credencial);
                    } else {
                        omitidosCount++;
                    }
                }
            } catch (err) {
                const mensaje = err instanceof Error ? err.message : String(err);
                this.logger.warn(`Error al importar fila: ${mensaje}`);
                omitidosCount++;
            }
            if (job && totalFilas > 0) {
                const pct = Math.round((i + 1) / totalFilas * 100);
                await job.updateProgress(pct);
            }
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "importaciones",
            valorNuevo: {
                tipo: dto.tipo,
                importados: importadosCount,
                omitidos: omitidosCount
            },
            direccionIp: ip
        });
        return {
            importadosCount,
            omitidosCount,
            mensaje: _constants.IMPORTACION_MESSAGES.IMPORTACION_EXITO(importadosCount, dto.tipo, omitidosCount),
            credenciales: credencialesEmitidas
        };
    }
    async procesarFila(handler, datos, actorId, ip) {
        const basePersona = (0, _utils.parsearPersonaDeFila)(datos);
        const personaExistente = await this.personasRepository.findByDocumento(basePersona.tipoDocumento, basePersona.numeroDocumento);
        return handler.procesar({
            datos,
            basePersona,
            personaExistente,
            actorId,
            ip
        });
    }
    async generarPlantillaExcel(tipo) {
        const propias = tipo === "apoderados" ? {
            parentesco: await this.apoderadosImportService.parentescos()
        } : {};
        return (0, _utils.generarPlantillaExcel)(tipo, propias);
    }
    generarReporteCredencialesExcel(jobId, contexto) {
        return this.trabajosSvc.generarReporteCredencialesExcel(jobId, contexto);
    }
    constructor(personasRepository, personasImportService, estudiantesImportService, docentesImportService, apoderadosImportService, auditService, importacionQueue, matriculasImportService, anioLectivoCls, cargaAcademicaImportService, horariosImportService, loteTemporalSvc, trabajosSvc){
        this.personasRepository = personasRepository;
        this.personasImportService = personasImportService;
        this.estudiantesImportService = estudiantesImportService;
        this.docentesImportService = docentesImportService;
        this.apoderadosImportService = apoderadosImportService;
        this.auditService = auditService;
        this.importacionQueue = importacionQueue;
        this.matriculasImportService = matriculasImportService;
        this.anioLectivoCls = anioLectivoCls;
        this.cargaAcademicaImportService = cargaAcademicaImportService;
        this.horariosImportService = horariosImportService;
        this.logger = new _common.Logger(ImportacionService.name);
        this.loteTemporalSvc = loteTemporalSvc ?? new _services.LoteTemporalImportService(importacionQueue);
        this.trabajosSvc = trabajosSvc ?? new _services.TrabajosImportService(importacionQueue);
    }
};
ImportacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(6, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.IMPORTACION)),
    _ts_param(7, (0, _common.Optional)()),
    _ts_param(8, (0, _common.Optional)()),
    _ts_param(9, (0, _common.Optional)()),
    _ts_param(10, (0, _common.Optional)()),
    _ts_param(11, (0, _common.Optional)()),
    _ts_param(12, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _personasrepository.PersonasRepository === "undefined" ? Object : _personasrepository.PersonasRepository,
        typeof _services.PersonasImportService === "undefined" ? Object : _services.PersonasImportService,
        typeof _services.EstudiantesImportService === "undefined" ? Object : _services.EstudiantesImportService,
        typeof _services.DocentesImportService === "undefined" ? Object : _services.DocentesImportService,
        typeof _services.ApoderadosImportService === "undefined" ? Object : _services.ApoderadosImportService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof Queue === "undefined" ? Object : Queue,
        typeof _services.MatriculasImportService === "undefined" ? Object : _services.MatriculasImportService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _services.CargaAcademicaImportService === "undefined" ? Object : _services.CargaAcademicaImportService,
        typeof _services.HorariosImportService === "undefined" ? Object : _services.HorariosImportService,
        typeof _services.LoteTemporalImportService === "undefined" ? Object : _services.LoteTemporalImportService,
        typeof _services.TrabajosImportService === "undefined" ? Object : _services.TrabajosImportService
    ])
], ImportacionService);

//# sourceMappingURL=importacion.service.js.map