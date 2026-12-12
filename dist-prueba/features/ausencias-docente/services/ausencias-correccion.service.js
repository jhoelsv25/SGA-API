"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AusenciasCorreccionService", {
    enumerable: true,
    get: function() {
        return AusenciasCorreccionService;
    }
});
const _catalogosservice = require("../../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
const _evidenciasausenciautil = require("../utils/evidencias-ausencia.util");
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
let AusenciasCorreccionService = class AusenciasCorreccionService {
    /**
   * HU2: Corregir una ausencia dentro de las 24 horas y antes del descargo.
   * Traza: CP-RF012-10, 11, 14, 15, 18.
   */ async corregir(id, dto, fotos, actorId, ip) {
        const ausencia = await this.buscarAusenciaExistente(id);
        const plazoHoras = await this.validarModificabilidad(ausencia, actorId, dto.motivoCambio);
        const datosHorario = await this.validarHorariosYSuperposicion(ausencia, dto);
        await this.catalogos.exigirDisponible("motivo_ausencia", datosHorario.motivo, ausencia.motivo);
        const { evidencias: fotosNuevas, nombresArchivos, listaFotos } = (0, _evidenciasausenciautil.prepararEvidenciasParaGuardar)(fotos, dto.metadatosFotos);
        const datosVersion = {
            ausenciaRaizId: ausencia.ausenciaRaizId ?? ausencia.id,
            sesionClaseId: ausencia.sesionClaseId,
            registradoPorId: actorId,
            horaDesde: datosHorario.horaDesde,
            horaHasta: datosHorario.horaHasta,
            motivo: datosHorario.motivo,
            observacion: datosHorario.observacion,
            version: ausencia.version + 1,
            motivoCambio: dto.motivoCambio.trim()
        };
        const versionCorregida = await this.repository.crearNuevaVersion(ausencia.id, datosVersion, fotosNuevas, dto.fotosRetiradasIds ?? []);
        await (0, _evidenciasausenciautil.guardarFotosEnDisco)(listaFotos, nombresArchivos);
        await this.auditarMutacion(actorId, versionCorregida.id, ausencia, versionCorregida, ip);
        const plazoDescargoDias = await this.obtenerPlazoDescargoDias();
        return (0, _utils.mapearAAusenciaResponseDto)(versionCorregida, plazoDescargoDias, plazoHoras);
    }
    /**
   * HU2: Anular una ausencia con motivo obligatorio.
   * Traza: CP-RF012-16, 17, 18.
   */ async anular(id, dto, actorId, ip) {
        if (!dto.motivoAnulacion || !dto.motivoAnulacion.trim()) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.ANULACION_SIN_MOTIVO);
        }
        const ausencia = await this.buscarAusenciaExistente(id);
        this.validarEstadoActivoParaAnulacion(ausencia);
        const estaBloqueado = await this.repository.bimestreEstaBloqueado(ausencia.sesion.fecha, ausencia.sesion.docenteId);
        if (estaBloqueado) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AUSENCIA.BIMESTRE_CERRADO);
        }
        const ausenciaAnulada = await this.repository.anularAusencia(id, actorId, dto.motivoAnulacion.trim());
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "ausencias_sesion",
            registroId: id,
            valorAnterior: {
                anulada: ausencia.anulada,
                motivoAnulacion: ausencia.motivoAnulacion
            },
            valorNuevo: {
                anulada: true,
                motivoAnulacion: dto.motivoAnulacion.trim(),
                anuladaPorId: actorId
            },
            direccionIp: ip
        });
        const plazoDescargoDias = await this.obtenerPlazoDescargoDias();
        const plazoCorreccionHoras = await this.obtenerPlazoCorreccionHoras();
        return (0, _utils.mapearAAusenciaResponseDto)(ausenciaAnulada, plazoDescargoDias, plazoCorreccionHoras);
    }
    /**
   * HU2: Consultar el historial completo de versiones de una ausencia.
   * Traza: CP-RF012-12.
   */ async obtenerHistorial(id) {
        const ausencia = await this.buscarAusenciaExistente(id);
        const raizId = ausencia.ausenciaRaizId ?? ausencia.id;
        const versiones = await this.repository.buscarVersionesDeRaiz(raizId);
        const versionesOrdenadas = [
            ...versiones
        ].sort((a, b)=>b.version - a.version);
        return {
            ausenciaRaizId: raizId,
            versiones: versionesOrdenadas.map((v)=>({
                    version: v.version,
                    vigente: v.vigente,
                    horaDesde: v.horaDesde,
                    horaHasta: v.horaHasta,
                    minutos: v.minutos,
                    motivo: v.motivo,
                    observacion: v.observacion,
                    motivoCambio: v.motivoCambio,
                    registradoPor: {
                        id: v.registradoPorId,
                        nombreCompleto: v.registradoPorNombre
                    },
                    registradoEn: v.registradoEn,
                    fotos: (v.fotos ?? []).map((f)=>({
                            id: f.id,
                            archivoUrl: f.archivoUrl,
                            tomadaEn: f.tomadaEn,
                            orden: f.orden
                        }))
                }))
        };
    }
    // ==========================================
    // PASOS PRIVADOS Y VALIDACIONES
    // ==========================================
    async buscarAusenciaExistente(id) {
        const ausencia = await this.repository.buscarPorId(id);
        if (!ausencia) {
            throw new _common.NotFoundException("Ausencia no encontrada.");
        }
        return ausencia;
    }
    validarEstadoActivoParaAnulacion(ausencia) {
        if (!ausencia.vigente) {
            throw new _common.ConflictException(_constants.MENSAJES_AUSENCIA.AUSENCIA_NO_VIGENTE);
        }
        if (ausencia.anulada) {
            throw new _common.ConflictException(_constants.MENSAJES_AUSENCIA.AUSENCIA_YA_ANULADA);
        }
    }
    async validarModificabilidad(ausencia, actorId, motivoCambio) {
        if (!motivoCambio || !motivoCambio.trim()) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.CORRECCION_SIN_MOTIVO);
        }
        if (!ausencia.vigente) {
            throw new _common.ConflictException(_constants.MENSAJES_AUSENCIA.AUSENCIA_NO_VIGENTE);
        }
        if (ausencia.anulada) {
            throw new _common.ConflictException(_constants.MENSAJES_AUSENCIA.AUSENCIA_YA_ANULADA);
        }
        const estaBloqueado = await this.repository.bimestreEstaBloqueado(ausencia.sesion.fecha, ausencia.sesion.docenteId);
        if (estaBloqueado) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AUSENCIA.BIMESTRE_CERRADO);
        }
        if (ausencia.registradoPorId !== actorId) {
            throw new _common.ForbiddenException("Solo quien registró la ausencia puede corregirla.");
        }
        if (ausencia.descargo !== null) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.CORRECCION_FUERA_DE_PLAZO);
        }
        const plazoHoras = await this.obtenerPlazoCorreccionHoras();
        const horasTranscurridas = (Date.now() - new Date(ausencia.registradoEn).getTime()) / (1000 * 60 * 60);
        if (horasTranscurridas > plazoHoras) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.CORRECCION_FUERA_DE_PLAZO);
        }
        return plazoHoras;
    }
    async validarHorariosYSuperposicion(ausencia, dto) {
        const horaDesde = dto.horaDesde ?? ausencia.horaDesde;
        const horaHasta = dto.horaHasta ?? ausencia.horaHasta;
        const motivo = dto.motivo ?? ausencia.motivo;
        const observacion = dto.observacion !== undefined ? dto.observacion?.trim() ?? null : ausencia.observacion;
        if (horaHasta <= horaDesde) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.HORAS_INVERTIDAS);
        }
        if (horaDesde < ausencia.sesion.horaInicio || horaHasta > ausencia.sesion.horaFin) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.FUERA_HORARIO_SESION(`${ausencia.sesion.horaInicio} a ${ausencia.sesion.horaFin}`));
        }
        const firmas = (0, _utils.tramoFueraDeFirmas)(ausencia.sesion, horaDesde, horaHasta);
        // Solo se exige si se cambian las horas: corregir el motivo de una ausencia antigua sigue permitido.
        const cambiaHoras = horaDesde !== ausencia.horaDesde || horaHasta !== ausencia.horaHasta;
        if (cambiaHoras && firmas) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.FUERA_DE_FIRMAS(firmas.desde, firmas.hasta));
        }
        const ausenciasVigentes = await this.repository.buscarAusenciasVigentesDeSesion(ausencia.sesionClaseId, ausencia.id);
        const raizIdActual = ausencia.ausenciaRaizId ?? ausencia.id;
        const hayCruce = ausenciasVigentes.some((otra)=>{
            const otraRaizId = otra.ausenciaRaizId ?? otra.id;
            if (otra.id === ausencia.id || otraRaizId === raizIdActual || otra.anulada) {
                return false;
            }
            return horaDesde < otra.horaHasta && horaHasta > otra.horaDesde;
        });
        if (hayCruce) {
            throw new _common.ConflictException(_constants.MENSAJES_AUSENCIA.TRAMOS_SUPERPUESTOS);
        }
        if (motivo === "otro" && (!observacion || !observacion.trim())) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.FALTA_OBSERVACION);
        }
        return {
            horaDesde,
            horaHasta,
            motivo,
            observacion
        };
    }
    async auditarMutacion(actorId, registroId, anterior, nuevo, ip) {
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "ausencias_sesion",
            registroId,
            valorAnterior: {
                id: anterior.id,
                horaDesde: anterior.horaDesde,
                horaHasta: anterior.horaHasta,
                minutos: anterior.minutos,
                version: anterior.version
            },
            valorNuevo: {
                id: nuevo.id,
                horaDesde: nuevo.horaDesde,
                horaHasta: nuevo.horaHasta,
                minutos: nuevo.minutos,
                version: nuevo.version,
                motivoCambio: nuevo.motivoCambio
            },
            direccionIp: ip
        });
    }
    async obtenerPlazoDescargoDias() {
        const plazoStr = await this.repository.obtenerVariableSistema(_constants.VARIABLES_AUSENCIA.PLAZO_DESCARGO_DIAS);
        return plazoStr ? parseInt(plazoStr, 10) : _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_DESCARGO_DIAS;
    }
    async obtenerPlazoCorreccionHoras() {
        const plazoStr = await this.repository.obtenerVariableSistema(_constants.VARIABLES_AUSENCIA.PLAZO_CORRECCION_HORAS);
        return plazoStr ? parseInt(plazoStr, 10) : _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_CORRECCION_HORAS;
    }
    constructor(repository, auditService, catalogos){
        this.repository = repository;
        this.auditService = auditService;
        this.catalogos = catalogos;
    }
};
AusenciasCorreccionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AusenciasDocenteRepository === "undefined" ? Object : _repositories.AusenciasDocenteRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], AusenciasCorreccionService);

//# sourceMappingURL=ausencias-correccion.service.js.map