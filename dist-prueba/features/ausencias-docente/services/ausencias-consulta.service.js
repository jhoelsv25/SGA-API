"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get AusenciasConsultaService () {
        return AusenciasConsultaService;
    },
    get MENSAJE_DESCARGO_AUSENCIA_ANULADA () {
        return MENSAJE_DESCARGO_AUSENCIA_ANULADA;
    },
    get MENSAJE_DESCARGO_AUSENCIA_NO_VIGENTE () {
        return MENSAJE_DESCARGO_AUSENCIA_NO_VIGENTE;
    }
});
const _fichadocenteutil = require("../../../common/utils/ficha-docente.util");
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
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
const MENSAJE_DESCARGO_AUSENCIA_ANULADA = "No se puede presentar descargo para una ausencia anulada.";
const MENSAJE_DESCARGO_AUSENCIA_NO_VIGENTE = "No se puede presentar descargo para una versión no vigente de la ausencia.";
let AusenciasConsultaService = class AusenciasConsultaService {
    /**
   * Obtiene los plazos configurables de descargo y corrección desde variables de sistema.
   */ async obtenerPlazosConfigurables() {
        const plazoDescargoStr = await this.repository.obtenerVariableSistema(_constants.VARIABLES_AUSENCIA.PLAZO_DESCARGO_DIAS);
        const plazoCorreccionStr = await this.repository.obtenerVariableSistema(_constants.VARIABLES_AUSENCIA.PLAZO_CORRECCION_HORAS);
        const plazoDescargoDias = plazoDescargoStr ? parseInt(plazoDescargoStr, 10) : _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_DESCARGO_DIAS;
        const plazoCorreccionHoras = plazoCorreccionStr ? parseInt(plazoCorreccionStr, 10) : _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_CORRECCION_HORAS;
        return {
            plazoDescargoDias,
            plazoCorreccionHoras
        };
    }
    /**
   * HU4: Listar ausencias para supervisores con filtros y cálculo de total de minutos.
   * Traza: CP-RF012-24.
   */ async listarSupervisor(query) {
        const anioAcademicoId = this.anioLectivoCls.id();
        const ausencias = await this.repository.listarSupervisor({
            anioAcademicoId,
            periodoId: query.periodoId,
            docenteId: query.docenteId,
            fechaDesde: query.fechaDesde,
            fechaHasta: query.fechaHasta
        });
        const { plazoDescargoDias, plazoCorreccionHoras } = await this.obtenerPlazosConfigurables();
        const data = ausencias.map((ausencia)=>(0, _utils.mapearAAusenciaResponseDto)(ausencia, plazoDescargoDias, plazoCorreccionHoras));
        const totalMinutos = ausencias.filter((a)=>!a.anulada && a.vigente).reduce((sum, a)=>sum + a.minutos, 0);
        const totalAusencias = ausencias.length;
        const totalAnuladas = ausencias.filter((a)=>a.anulada).length;
        return {
            data,
            totalMinutos,
            totalAusencias,
            totalAnuladas
        };
    }
    /**
   * HU3: Listar ausencias del docente autenticado (solo vigentes y de sus sesiones).
   * Traza: CP-RF012-13, 19, 23.
   */ async misAusencias(personaId) {
        const docente = await this.repository.docentePorPersonaId(personaId);
        if (!docente) {
            throw (0, _fichadocenteutil.sinFichaDocente)();
        }
        const anioAcademicoId = this.anioLectivoCls.id();
        const ausencias = await this.repository.listarPorDocente(docente.id, anioAcademicoId);
        // CP-RF012-13: Retornar únicamente versiones vigentes
        const ausenciasVigentes = ausencias.filter((a)=>a.vigente);
        const { plazoDescargoDias, plazoCorreccionHoras } = await this.obtenerPlazosConfigurables();
        return ausenciasVigentes.map((ausencia)=>(0, _utils.mapearAAusenciaResponseDto)(ausencia, plazoDescargoDias, plazoCorreccionHoras));
    }
    /**
   * HU3: Obtener el detalle de una ausencia para el docente autenticado.
   * Traza: CP-RF012-13, 19, 23.
   */ async obtenerDetalleDocente(id, personaId) {
        const docente = await this.repository.docentePorPersonaId(personaId);
        if (!docente) {
            throw (0, _fichadocenteutil.sinFichaDocente)();
        }
        const ausencia = await this.repository.buscarPorId(id);
        if (!ausencia) {
            throw new _common.NotFoundException("Ausencia no encontrada.");
        }
        // CP-RF012-23: Solo puede consultar sus propias ausencias
        if (ausencia.sesion.docenteId !== docente.id) {
            throw new _common.ForbiddenException("No tiene acceso a las ausencias de otro docente.");
        }
        // CP-RF012-13: Solo versión vigente
        if (!ausencia.vigente) {
            throw new _common.NotFoundException("Ausencia no encontrada.");
        }
        const { plazoDescargoDias, plazoCorreccionHoras } = await this.obtenerPlazosConfigurables();
        return (0, _utils.mapearAAusenciaResponseDto)(ausencia, plazoDescargoDias, plazoCorreccionHoras);
    }
    /**
   * HU3: Registrar el descargo único del docente dentro del plazo de 7 días.
   * Traza: CP-RF012-20, 21, 22, 23, 18.
   */ async presentarDescargo(id, dto, personaId, actorId, ip) {
        // 1. Verificar existencia del docente autenticado
        const docente = await this.repository.docentePorPersonaId(personaId);
        if (!docente) {
            throw (0, _fichadocenteutil.sinFichaDocente)();
        }
        // 2. Existencia y pertenencia (CP-RF012-23)
        const ausencia = await this.repository.buscarPorId(id);
        if (!ausencia || ausencia.sesion.docenteId !== docente.id) {
            throw new _common.ForbiddenException("No tiene acceso a las ausencias de otro docente.");
        }
        // 3. Validación de vigencia y anulación (Reparación T05: VAL-3)
        if (ausencia.anulada) {
            throw new _common.BadRequestException(MENSAJE_DESCARGO_AUSENCIA_ANULADA);
        }
        if (!ausencia.vigente) {
            throw new _common.BadRequestException(MENSAJE_DESCARGO_AUSENCIA_NO_VIGENTE);
        }
        // 4. Bimestre cerrado o consolidado (CP-RF012-18)
        const estaBloqueado = await this.repository.bimestreEstaBloqueado(ausencia.sesion.fecha, ausencia.sesion.docenteId);
        if (estaBloqueado) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AUSENCIA.BIMESTRE_CERRADO);
        }
        // 5. Descargo repetido (CP-RF012-22)
        if (ausencia.descargo !== null) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.DESCARGO_REPETIDO);
        }
        // 6. Descargo fuera de plazo (CP-RF012-21)
        const { plazoDescargoDias } = await this.obtenerPlazosConfigurables();
        const fechaRegistro = new Date(ausencia.registradoEn);
        const fechaVencimiento = new Date(fechaRegistro.getTime() + plazoDescargoDias * 24 * 60 * 60 * 1000);
        if (Date.now() > fechaVencimiento.getTime()) {
            const fechaFormateada = (0, _utils.formatearFechaDdMmYyyy)(fechaVencimiento);
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.DESCARGO_FUERA_DE_PLAZO(fechaFormateada));
        }
        // 7. Validar que el texto del descargo no esté vacío
        if (!dto.descargo || !dto.descargo.trim()) {
            throw new _common.BadRequestException("El texto del descargo es obligatorio.");
        }
        const textoDescargo = dto.descargo.trim();
        // 8. Persistir descargo en BD (CP-RF012-20)
        await this.repository.guardarDescargo(id, textoDescargo);
        // 9. Registrar en bitácora de auditoría (RF-003)
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "ausencias_sesion",
            registroId: id,
            valorAnterior: {
                descargo: ausencia.descargo
            },
            valorNuevo: {
                descargo: textoDescargo
            },
            direccionIp: ip
        });
        // 10. Respuesta exitosa
        return {
            mensaje: _constants.MENSAJES_AUSENCIA.DESCARGO_ENVIADO
        };
    }
    constructor(repository, auditService, anioLectivoCls){
        this.repository = repository;
        this.auditService = auditService;
        this.anioLectivoCls = anioLectivoCls;
    }
};
AusenciasConsultaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AusenciasDocenteRepository === "undefined" ? Object : _repositories.AusenciasDocenteRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], AusenciasConsultaService);

//# sourceMappingURL=ausencias-consulta.service.js.map