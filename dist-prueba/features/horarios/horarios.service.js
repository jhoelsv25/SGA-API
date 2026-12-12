"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosService", {
    enumerable: true,
    get: function() {
        return HorariosService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _cacheservice = require("../../core/cache/cache.service");
const _iaservice = require("../../core/ia/ia.service");
const _aniosservice = require("../anio-escolar/anios.service");
const _docentes = require("../docentes");
const _secciones = require("../secciones");
const _repositories = require("../variables-sistema/repositories");
const _repositories1 = require("./repositories");
const _services = require("./services");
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
let HorariosService = class HorariosService {
    crearBloque(seccionId, dto, actorId, ip) {
        return this.bloquesService.crearBloque(seccionId, dto, actorId, ip);
    }
    actualizarBloque(id, dto, actorId, ip) {
        return this.bloquesService.actualizarBloque(id, dto, actorId, ip);
    }
    crearBloquesLote(seccionId, dto, actorId, ip) {
        return this.bloquesService.crearBloquesLote(seccionId, dto, actorId, ip);
    }
    eliminarBloque(id, actorId, ip) {
        return this.bloquesService.eliminarBloque(id, actorId, ip);
    }
    listarPorSeccion(seccionId) {
        return this.consultaService.listarPorSeccion(seccionId);
    }
    listarBloquesConsolidados(filtros) {
        return this.consultaService.listarBloquesConsolidados(filtros);
    }
    generarHorarioSeccionPdf(seccionId, docenteId) {
        return this.pdfService.generarHorarioSeccionPdf(seccionId, docenteId);
    }
    generarHorariosConsolidadoPdf(filtros) {
        return this.pdfService.generarHorariosConsolidadoPdf(filtros);
    }
    proponerGrilla(seccionId, horaEntrada) {
        return this.planificacionService.proponerGrilla(seccionId, horaEntrada);
    }
    proponerConIa(seccionId, dto) {
        return this.planificacionService.proponerConIa(seccionId, dto);
    }
    copiar(origenId, destinoId, actorId, ip) {
        return this.planificacionService.copiar(origenId, destinoId, actorId, ip);
    }
    miHorario(personaId) {
        return this.consultaService.miHorario(personaId);
    }
    generarMiHorarioPdf(personaId) {
        return this.pdfService.generarMiHorarioPdf(personaId);
    }
    generarHorarioEstudiantePdf(estudianteId, usuario) {
        return this.pdfService.generarHorarioEstudiantePdf(estudianteId, usuario);
    }
    horarioDeEstudiante(estudianteId, usuario) {
        return this.consultaService.horarioDeEstudiante(estudianteId, usuario);
    }
    constructor(horariosRepo, seccionesRepo, docentesRepo, aniosService, anioLectivoCls, auditService, _variablesSistemaRepo, iaService, cacheService, consultaService, pdfService, planificacionService, bloquesService){
        this.consultaService = consultaService ?? new _services.HorariosConsultaService(horariosRepo, aniosService, anioLectivoCls, cacheService);
        this.pdfService = pdfService ?? new _services.HorariosPdfService(horariosRepo, docentesRepo, aniosService, anioLectivoCls, this.consultaService);
        this.planificacionService = planificacionService ?? new _services.HorariosPlanificacionService(horariosRepo, seccionesRepo, aniosService, anioLectivoCls, auditService, this.consultaService, iaService);
        this.bloquesService = bloquesService ?? new _services.HorariosBloquesService(horariosRepo, seccionesRepo, aniosService, anioLectivoCls, auditService, this.consultaService);
    }
};
HorariosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(6, (0, _common.Optional)()),
    _ts_param(7, (0, _common.Optional)()),
    _ts_param(8, (0, _common.Optional)()),
    _ts_param(9, (0, _common.Optional)()),
    _ts_param(10, (0, _common.Optional)()),
    _ts_param(11, (0, _common.Optional)()),
    _ts_param(12, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories1.HorariosRepository === "undefined" ? Object : _repositories1.HorariosRepository,
        typeof _secciones.SeccionesRepository === "undefined" ? Object : _secciones.SeccionesRepository,
        typeof _docentes.DocentesRepository === "undefined" ? Object : _docentes.DocentesRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _repositories.VariablesSistemaRepository === "undefined" ? Object : _repositories.VariablesSistemaRepository,
        typeof _iaservice.IaService === "undefined" ? Object : _iaservice.IaService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService,
        typeof _services.HorariosConsultaService === "undefined" ? Object : _services.HorariosConsultaService,
        typeof _services.HorariosPdfService === "undefined" ? Object : _services.HorariosPdfService,
        typeof _services.HorariosPlanificacionService === "undefined" ? Object : _services.HorariosPlanificacionService,
        typeof _services.HorariosBloquesService === "undefined" ? Object : _services.HorariosBloquesService
    ])
], HorariosService);

//# sourceMappingURL=horarios.service.js.map