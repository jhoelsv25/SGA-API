"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AusenciasDocenteService", {
    enumerable: true,
    get: function() {
        return AusenciasDocenteService;
    }
});
const _catalogosservice = require("../../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _ausenciasconsultaservice = require("./ausencias-consulta.service");
const _ausenciascorreccionservice = require("./ausencias-correccion.service");
const _ausenciasregistroservice = require("./ausencias-registro.service");
const _repositories = require("../repositories");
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
let AusenciasDocenteService = class AusenciasDocenteService {
    /**
   * HU1: Registrar una ausencia en una sesión de clase con fotos opcionales.
   * Traza: CP-RF012-01, 02, 03, 04, 05, 06, 07, 08, 09, 18, 25.
   */ async registrar(dto, fotos, actorId, ip) {
        return this.servicioRegistro.registrar(dto, fotos, actorId, ip);
    }
    /**
   * HU2: Corregir una ausencia dentro de las 24 horas y antes del descargo.
   * Traza: CP-RF012-10, 11, 14, 15, 18.
   */ async corregir(id, dto, fotos, actorId, ip) {
        return this.servicioCorreccion.corregir(id, dto, fotos, actorId, ip);
    }
    /**
   * HU2: Anular una ausencia con motivo obligatorio.
   * Traza: CP-RF012-16, 17, 18.
   */ async anular(id, dto, actorId, ip) {
        return this.servicioCorreccion.anular(id, dto, actorId, ip);
    }
    /**
   * HU2: Consultar el historial completo de versiones de una ausencia (Director / Subdirector).
   * Traza: CP-RF012-12.
   */ async obtenerHistorial(id) {
        return this.servicioCorreccion.obtenerHistorial(id);
    }
    /**
   * HU4: Listar ausencias para supervisores con filtros y cálculo de total de minutos (excluyendo anuladas).
   * Traza: CP-RF012-24.
   */ async listarSupervisor(query) {
        return this.servicioConsulta.listarSupervisor(query);
    }
    /**
   * HU3: Listar ausencias del docente autenticado (solo vigentes y de sus sesiones).
   * Traza: CP-RF012-13, 19, 23.
   */ async misAusencias(personaId) {
        return this.servicioConsulta.misAusencias(personaId);
    }
    /**
   * HU3: Obtener el detalle de una ausencia para el docente autenticado.
   * Traza: CP-RF012-13, 19, 23.
   */ async obtenerDetalleDocente(id, personaId) {
        return this.servicioConsulta.obtenerDetalleDocente(id, personaId);
    }
    /**
   * HU3: Registrar el descargo único del docente dentro del plazo de 7 días.
   * Traza: CP-RF012-20, 21, 22, 23, 18.
   */ async presentarDescargo(id, dto, personaId, actorId, ip) {
        return this.servicioConsulta.presentarDescargo(id, dto, personaId, actorId, ip);
    }
    constructor(repository, notificacionesService, auditService, anioLectivoCls, catalogos, registroService, correccionService, consultaService){
        this.repository = repository;
        this.notificacionesService = notificacionesService;
        this.auditService = auditService;
        this.anioLectivoCls = anioLectivoCls;
        this.servicioRegistro = registroService ?? new _ausenciasregistroservice.AusenciasRegistroService(repository, notificacionesService, auditService, anioLectivoCls, catalogos);
        this.servicioCorreccion = correccionService ?? new _ausenciascorreccionservice.AusenciasCorreccionService(repository, auditService, catalogos);
        this.servicioConsulta = consultaService ?? new _ausenciasconsultaservice.AusenciasConsultaService(repository, auditService, anioLectivoCls);
    }
};
AusenciasDocenteService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_param(7, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AusenciasDocenteRepository === "undefined" ? Object : _repositories.AusenciasDocenteRepository,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService,
        typeof _ausenciasregistroservice.AusenciasRegistroService === "undefined" ? Object : _ausenciasregistroservice.AusenciasRegistroService,
        typeof _ausenciascorreccionservice.AusenciasCorreccionService === "undefined" ? Object : _ausenciascorreccionservice.AusenciasCorreccionService,
        typeof _ausenciasconsultaservice.AusenciasConsultaService === "undefined" ? Object : _ausenciasconsultaservice.AusenciasConsultaService
    ])
], AusenciasDocenteService);

//# sourceMappingURL=ausencias-docente.service.js.map