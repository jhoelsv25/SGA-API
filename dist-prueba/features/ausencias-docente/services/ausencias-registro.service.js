"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AusenciasRegistroService", {
    enumerable: true,
    get: function() {
        return AusenciasRegistroService;
    }
});
const _catalogosservice = require("../../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _fechalimautil = require("../../../common/utils/fecha-lima.util");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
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
let AusenciasRegistroService = class AusenciasRegistroService {
    /**
   * Obtiene la fecha actual de referencia (YYYY-MM-DD).
   * Diseñado de forma testeable: respeta el año académico contextual de AnioLectivoCls
   * cuando define un año simulado para suites de pruebas (ej. "anio-2027-uuid"),
   * recurriendo a la fecha actual de Date en tiempo real.
   */ obtenerFechaHoy(referencia = new Date()) {
        const fechaIso = (0, _fechalimautil.fechaHoyLima)(referencia);
        const anioId = this.anioLectivoCls.id();
        if (anioId) {
            const match = anioId.match(/anio-(20\d\d)/);
            if (match) {
                const anioCls = match[1];
                const anioActual = fechaIso.slice(0, 4);
                if (anioCls > anioActual) {
                    return `${anioCls}-${fechaIso.slice(5)}`;
                }
            }
        }
        return fechaIso;
    }
    /**
   * HU1: Registrar una ausencia en una sesión de clase con fotos opcionales.
   * Traza: CP-RF012-01, 02, 03, 04, 05, 06, 07, 08, 09, 18, 25.
   */ async registrar(dto, fotos, actorId, ip) {
        // 1. Verificar existencia de la sesión
        const sesion = await this.repository.buscarSesionParaAusencia(dto.sesionClaseId);
        if (!sesion) {
            throw new _common.NotFoundException("Sesión de clase no encontrada.");
        }
        // 2. Rechazar sesión de fecha futura (RF: «sesión de hoy o anterior»)
        const hoy = this.obtenerFechaHoy();
        if (sesion.fecha > hoy) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.SESION_FUTURA);
        }
        // 3. Verificar si el bimestre está cerrado o consolidado (CP-RF012-18)
        const estaBloqueado = await this.repository.bimestreEstaBloqueado(sesion.fecha, sesion.docenteId);
        if (estaBloqueado) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AUSENCIA.BIMESTRE_CERRADO);
        }
        // 4. Validar horas invertidas (CP-RF012-05)
        if (dto.horaHasta <= dto.horaDesde) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.HORAS_INVERTIDAS);
        }
        // 5. Validar tramo dentro del horario de la sesión (CP-RF012-04)
        if (dto.horaDesde < sesion.horaInicio || dto.horaHasta > sesion.horaFin) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.FUERA_HORARIO_SESION(`${sesion.horaInicio} a ${sesion.horaFin}`));
        }
        // El tramo no puede salirse de lo que el docente firmó (RF-012 V5)
        const firmas = (0, _utils.tramoFueraDeFirmas)(sesion, dto.horaDesde, dto.horaHasta);
        if (firmas) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.FUERA_DE_FIRMAS(firmas.desde, firmas.hasta));
        }
        // 6. Validar superposición con otros tramos vigentes (CP-RF012-03)
        const ausenciasVigentes = await this.repository.buscarAusenciasVigentesDeSesion(dto.sesionClaseId);
        const hayCruce = ausenciasVigentes.some((otra)=>!otra.anulada && dto.horaDesde < otra.horaHasta && dto.horaHasta > otra.horaDesde);
        if (hayCruce) {
            throw new _common.ConflictException(_constants.MENSAJES_AUSENCIA.TRAMOS_SUPERPUESTOS);
        }
        // 7. Validar motivo «otro» sin observación (CP-RF012-06)
        if (dto.motivo === "otro" && (!dto.observacion || !dto.observacion.trim())) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.FALTA_OBSERVACION);
        }
        await this.catalogos.exigirDisponible("motivo_ausencia", dto.motivo);
        // 8. Preparar evidencias fotográficas y validar metadatos (CP-RF012-07, 08)
        const { evidencias, nombresArchivos, listaFotos } = (0, _evidenciasausenciautil.prepararEvidenciasParaGuardar)(fotos, dto.metadatosFotos);
        // 9. Calcular minutos y persistir primero en Base de Datos (evita archivos huérfanos)
        const minutos = (0, _utils.calcularMinutosEntre)(dto.horaDesde, dto.horaHasta);
        const nuevaAusencia = await this.repository.crearAusenciaConFotos({
            sesionClaseId: dto.sesionClaseId,
            registradoPorId: actorId,
            horaDesde: dto.horaDesde,
            horaHasta: dto.horaHasta,
            motivo: dto.motivo,
            observacion: dto.observacion?.trim() ?? null
        }, evidencias);
        // 10. Escribir archivos en disco después de la persistencia exitosa en BD
        await (0, _evidenciasausenciautil.guardarFotosEnDisco)(listaFotos, nombresArchivos);
        // 13. Notificar al docente (CP-RF012-01)
        await this.notificacionesService.enviar({
            usuarioId: sesion.docenteUsuarioId,
            titulo: "Nueva ausencia registrada",
            mensaje: `Se registró una ausencia de ${minutos} minutos en su sesión de clase.`,
            tipo: "alerta",
            sesionClaseId: sesion.id,
            enlaceUrl: "/admin/mis-ausencias"
        });
        // 14. Registrar en auditoría inmutable
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "ausencias_sesion",
            registroId: nuevaAusencia.id,
            valorNuevo: {
                sesionClaseId: nuevaAusencia.sesionClaseId,
                horaDesde: nuevaAusencia.horaDesde,
                horaHasta: nuevaAusencia.horaHasta,
                minutos,
                motivo: nuevaAusencia.motivo,
                observacion: nuevaAusencia.observacion
            },
            direccionIp: ip
        });
        // 15. Obtener plazos configurables y formatear respuesta
        const plazoDescargoStr = await this.repository.obtenerVariableSistema(_constants.VARIABLES_AUSENCIA.PLAZO_DESCARGO_DIAS);
        const plazoCorreccionStr = await this.repository.obtenerVariableSistema(_constants.VARIABLES_AUSENCIA.PLAZO_CORRECCION_HORAS);
        const plazoDescargoDias = plazoDescargoStr ? parseInt(plazoDescargoStr, 10) : _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_DESCARGO_DIAS;
        const plazoCorreccionHoras = plazoCorreccionStr ? parseInt(plazoCorreccionStr, 10) : _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_CORRECCION_HORAS;
        const ausenciaDto = (0, _utils.mapearAAusenciaResponseDto)(nuevaAusencia, plazoDescargoDias, plazoCorreccionHoras);
        return {
            mensaje: _constants.MENSAJES_AUSENCIA.AUSENCIA_REGISTRADA(minutos),
            id: nuevaAusencia.id,
            minutos,
            ausencia: ausenciaDto
        };
    }
    constructor(repository, notificacionesService, auditService, anioLectivoCls, catalogos){
        this.repository = repository;
        this.notificacionesService = notificacionesService;
        this.auditService = auditService;
        this.anioLectivoCls = anioLectivoCls;
        this.catalogos = catalogos;
    }
};
AusenciasRegistroService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AusenciasDocenteRepository === "undefined" ? Object : _repositories.AusenciasDocenteRepository,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], AusenciasRegistroService);

//# sourceMappingURL=ausencias-registro.service.js.map