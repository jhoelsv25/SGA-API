"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosConsultaService", {
    enumerable: true,
    get: function() {
        return HorariosConsultaService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _fichadocenteutil = require("../../../common/utils/ficha-docente.util");
const _cacheservice = require("../../../core/cache/cache.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _repositories = require("../repositories");
const _horariosbasehelper = require("./horarios-base.helper");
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
let HorariosConsultaService = class HorariosConsultaService {
    async invalidarCacheSeccion(seccionId) {
        await this.cacheService?.del((0, _horariosbasehelper.claveCacheHorarioSeccion)(seccionId));
    }
    async listarPorSeccion(seccionId) {
        if (!this.cacheService) {
            return this.resolverListarPorSeccion(seccionId);
        }
        return this.cacheService.getOrSet((0, _horariosbasehelper.claveCacheHorarioSeccion)(seccionId), ()=>this.resolverListarPorSeccion(seccionId), _horariosbasehelper.TTL_CACHE_HORARIO_SECCION_SEGUNDOS);
    }
    async resolverListarPorSeccion(seccionId) {
        if (this.horariosRepo.consultarHorarioSeccionSql) {
            const { bloques, resumenHoras } = await this.horariosRepo.consultarHorarioSeccionSql(seccionId);
            return {
                bloques,
                resumenHoras,
                advertencias: (0, _horariosbasehelper.construirAdvertenciasDesdeResumen)(resumenHoras)
            };
        }
        const [bloques, horasPlanMap, horasHorarioMap] = await Promise.all([
            this.horariosRepo.findBySeccion(seccionId),
            this.horariosRepo.horasPlanPorCurso(seccionId),
            this.horariosRepo.horasPorCurso(seccionId)
        ]);
        const resumenHoras = Object.entries(horasPlanMap).map(([cursoSeccionId, planInfo])=>({
                cursoId: cursoSeccionId,
                cursoNombre: planInfo.cursoNombre,
                horasHorario: horasHorarioMap[cursoSeccionId] ?? 0,
                horasPlan: planInfo.horasPlan
            }));
        return {
            bloques,
            resumenHoras,
            advertencias: (0, _horariosbasehelper.construirAdvertenciasDesdeResumen)(resumenHoras)
        };
    }
    async listarBloquesConsolidados(filtros) {
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, false);
        const secciones = await this.horariosRepo.listarSeccionesYBloquesDeAnio?.(anio.id, filtros) ?? [];
        return {
            anio: anio.anio,
            secciones
        };
    }
    async miHorario(personaId) {
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, false);
        const docente = await this.horariosRepo.docentePorPersonaId(personaId);
        if (!docente) {
            throw (0, _fichadocenteutil.sinFichaDocente)();
        }
        const bloques = await this.horariosRepo.findByDocente(anio.id, docente.id);
        return {
            docenteId: docente.id,
            bloques
        };
    }
    async horarioDeEstudiante(estudianteId, usuario) {
        const rol = (usuario.role ?? usuario.rol ?? "").trim().toLowerCase();
        let idConsulta = estudianteId;
        if (rol === "estudiante") {
            const estudiantePersonaId = usuario.personaId ?? usuario.id;
            if (estudiantePersonaId !== estudianteId && usuario.id !== estudianteId) {
                throw new _common.ForbiddenException("No tiene permiso para consultar el horario de otro estudiante.");
            }
            idConsulta = estudiantePersonaId;
        } else if (rol === "apoderado") {
            const apoderadoPersonaId = usuario.personaId ?? usuario.id;
            const esVinculado = await this.horariosRepo.esApoderadoDeEstudiante(apoderadoPersonaId, estudianteId);
            if (!esVinculado) {
                throw new _common.ForbiddenException("No tiene permiso para consultar el horario de este estudiante.");
            }
        }
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, false);
        const matricula = await this.horariosRepo.matriculaEstudiante(anio.id, idConsulta);
        if (!matricula || matricula.estado !== "matriculado") {
            throw new _common.NotFoundException("El estudiante no cuenta con matrícula activa en el año académico.");
        }
        const bloques = await this.horariosRepo.findBySeccion(matricula.seccionId);
        return {
            seccionId: matricula.seccionId,
            bloques
        };
    }
    constructor(horariosRepo, aniosService, anioLectivoCls, cacheService){
        this.horariosRepo = horariosRepo;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.cacheService = cacheService;
    }
};
HorariosConsultaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.HorariosRepository === "undefined" ? Object : _repositories.HorariosRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], HorariosConsultaService);

//# sourceMappingURL=horarios-consulta.service.js.map