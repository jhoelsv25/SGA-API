"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesIaService", {
    enumerable: true,
    get: function() {
        return SesionesIaService;
    }
});
const _common = require("@nestjs/common");
const _nodecrypto = require("node:crypto");
const _cacheservice = require("../../../core/cache/cache.service");
const _iaservice = require("../../../core/ia/ia.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _aulavirtualservice = require("../../aula-virtual/aula-virtual.service");
const _prompts = require("../prompts");
const _repositories = require("../repositories");
const _sesionescontextohelper = require("./sesiones-contexto.helper");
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
let SesionesIaService = class SesionesIaService {
    async crearBorradorEnAulaVirtual(sesion, tema, usuario, ip) {
        if (!this.aulaVirtualService) return false;
        try {
            const cursoSeccionId = await this.repository.cursoSeccionDeSesion(sesion.id);
            if (!cursoSeccionId) return false;
            const anio = await this.aniosService.anioVigente();
            if (!anio) return false;
            const bimestre = anio.bimestres.find((b)=>b.fechaInicio.slice(0, 10) <= sesion.fecha && sesion.fecha <= b.fechaFin.slice(0, 10)) ?? anio.bimestres[0];
            if (!bimestre) return false;
            const contenido = await this.construirContenidoUnidad(sesion, tema);
            await this.aulaVirtualService.crearUnidad(cursoSeccionId, {
                titulo: contenido.titulo.slice(0, 150),
                descripcion: contenido.descripcion.slice(0, 1000),
                periodoId: bimestre.id,
                fechaInicio: bimestre.fechaInicio.slice(0, 10),
                fechaFin: bimestre.fechaFin.slice(0, 10),
                publicada: false
            }, usuario, ip);
            return true;
        } catch (error) {
            this.logger.warn(`No se pudo crear borrador en Aula Virtual para sesión ${sesion.id}: ${error.message}`);
            return false;
        }
    }
    async sugerirTema(sesionId, dto, usuario) {
        const docenteId = await this.ctx.docenteDelUsuario(usuario);
        const sesion = await this.ctx.sesionDelDocente(sesionId, docenteId);
        const recientes = await this.repository.ultimosTemasDocente(docenteId, sesion.fecha);
        const delCurso = recientes.find((r)=>r.cursoNombre === sesion.cursoNombre && r.seccionNombre === sesion.seccionNombre)?.temas ?? [];
        const borrador = dto.borrador?.trim();
        if (!this.iaService?.estaHabilitada() || !await this.ctx.iaActiva()) {
            return {
                sugerencias: borrador ? [
                    borrador,
                    ...delCurso
                ].slice(0, 3) : delCurso.slice(0, 3)
            };
        }
        try {
            const claveCache = `ia:sugerir-tema:${sesion.id}:${(0, _nodecrypto.createHash)("sha256").update(borrador ?? "").digest("hex").slice(0, 16)}`;
            const enCache = await this.cacheService?.get(claveCache);
            if (enCache && enCache.length > 0) return {
                sugerencias: enCache
            };
            const respuesta = await this.iaService.generarEstructurado({
                instruccionSistema: _prompts.INSTRUCCION_SISTEMA_SUGERIR_TEMA,
                prompt: (0, _prompts.construirPromptSugerirTema)({
                    cursoNombre: sesion.cursoNombre,
                    seccionNombre: sesion.seccionNombre,
                    temasRecientes: delCurso,
                    borrador
                })
            });
            const sugerencias = (respuesta.datos.sugerencias ?? []).map((s)=>s.trim()).filter((s)=>s.length > 0).slice(0, 3);
            if (sugerencias.length > 0) {
                await this.cacheService?.set(claveCache, sugerencias, 300);
                return {
                    sugerencias
                };
            }
            return {
                sugerencias: delCurso.slice(0, 3)
            };
        } catch  {
            return {
                sugerencias: borrador ? [
                    borrador,
                    ...delCurso
                ].slice(0, 3) : delCurso.slice(0, 3)
            };
        }
    }
    async construirContenidoUnidad(sesion, tema) {
        const respaldo = {
            titulo: tema.slice(0, 150),
            descripcion: `Sesión de clase del ${sesion.fecha}: ${tema}`
        };
        if (!this.iaService?.estaHabilitada() || !await this.ctx.iaActiva()) return respaldo;
        try {
            const resultado = await this.iaService.generarEstructurado({
                instruccionSistema: _prompts.INSTRUCCION_SISTEMA_UNIDAD_AULA_VIRTUAL,
                prompt: (0, _prompts.construirPromptUnidadAulaVirtual)({
                    cursoNombre: sesion.cursoNombre,
                    seccionNombre: sesion.seccionNombre,
                    tema
                })
            });
            return {
                titulo: resultado.datos.titulo?.trim() || respaldo.titulo,
                descripcion: resultado.datos.descripcion?.trim() || respaldo.descripcion
            };
        } catch  {
            return respaldo;
        }
    }
    constructor(repository, aniosService, ctx, aulaVirtualService, iaService, cacheService){
        this.repository = repository;
        this.aniosService = aniosService;
        this.ctx = ctx;
        this.aulaVirtualService = aulaVirtualService;
        this.iaService = iaService;
        this.cacheService = cacheService;
        this.logger = new _common.Logger(SesionesIaService.name);
    }
};
SesionesIaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _sesionescontextohelper.SesionesContextoHelper === "undefined" ? Object : _sesionescontextohelper.SesionesContextoHelper,
        typeof _aulavirtualservice.AulaVirtualService === "undefined" ? Object : _aulavirtualservice.AulaVirtualService,
        typeof _iaservice.IaService === "undefined" ? Object : _iaservice.IaService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], SesionesIaService);

//# sourceMappingURL=sesiones-ia.service.js.map