"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargaAcademicaService", {
    enumerable: true,
    get: function() {
        return CargaAcademicaService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _cacheservice = require("../../core/cache/cache.service");
const _aniosservice = require("../anio-escolar/anios.service");
const _docentes = require("../docentes");
const _constants = require("./constants");
const _repositories = require("./repositories");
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
let CargaAcademicaService = class CargaAcademicaService {
    async asignarDocente(cursoSeccionId, dto, actorId, ip) {
        const cursoSeccion = await this.cargaRepo.findCursoSeccionById(cursoSeccionId);
        if (!cursoSeccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_CARGA_ACADEMICA.CURSO_SECCION_NO_ENCONTRADO);
        }
        if (cursoSeccion.seccionEstado === "cerrada") {
            throw new _common.BadRequestException(_constants.MENSAJES_CARGA_ACADEMICA.SECCION_CERRADA);
        }
        const anio = await this.resolverAnio(true);
        if (dto.docenteId) {
            const docente = await this.docentesRepo.findById(dto.docenteId);
            if (!docente || docente.estado !== "activo") {
                throw new _common.BadRequestException(_constants.MENSAJES_CARGA_ACADEMICA.DOCENTE_INACTIVO);
            }
            const horasActuales = await this.cargaRepo.horasAsignadasDocente(anio.id, dto.docenteId, cursoSeccionId);
            const horasTotales = horasActuales + cursoSeccion.horasPlan;
            const excede = horasTotales > docente.jornadaHoras;
            if (excede && !dto.confirmarExceso) {
                throw new _common.ConflictException({
                    message: (0, _utils.construirMensajeExcesoJornada)(horasTotales, docente.jornadaHoras),
                    requiereConfirmacion: true
                });
            }
            const item = await this.cargaRepo.updateDocente(cursoSeccionId, dto.docenteId);
            await this.cacheService?.del(`horarios:seccion:${cursoSeccion.seccionId}`);
            await this.auditService.log({
                usuarioId: actorId,
                accion: "actualizar",
                tabla: _constants.TABLA_CURSOS_SECCION,
                registroId: cursoSeccionId,
                valorAnterior: {
                    docenteId: cursoSeccion.docenteId
                },
                valorNuevo: {
                    docenteId: dto.docenteId
                },
                direccionIp: ip
            });
            return {
                item,
                cargaDocente: {
                    horasAsignadas: horasTotales,
                    jornadaHoras: docente.jornadaHoras,
                    excede
                }
            };
        }
        // Desasignación de docente (docenteId: null)
        const item = await this.cargaRepo.updateDocente(cursoSeccionId, null);
        await this.cacheService?.del(`horarios:seccion:${cursoSeccion.seccionId}`);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: _constants.TABLA_CURSOS_SECCION,
            registroId: cursoSeccionId,
            valorAnterior: {
                docenteId: cursoSeccion.docenteId
            },
            valorNuevo: {
                docenteId: null
            },
            direccionIp: ip
        });
        return {
            item,
            cargaDocente: {
                horasAsignadas: 0,
                jornadaHoras: 0,
                excede: false
            }
        };
    }
    async findBySeccion(seccionId) {
        const items = await this.cargaRepo.findBySeccion(seccionId);
        return {
            seccionId,
            items
        };
    }
    async findByDocente(docenteId) {
        const anio = await this.resolverAnio(false);
        const docente = await this.docentesRepo.findById(docenteId);
        if (!docente) {
            throw new _common.NotFoundException(_constants.MENSAJES_CARGA_ACADEMICA.DOCENTE_NO_ENCONTRADO);
        }
        const cursos = await this.cargaRepo.findByDocente(anio.id, docenteId);
        const horasAsignadas = cursos.reduce((acc, c)=>acc + c.horas, 0);
        const excede = horasAsignadas > docente.jornadaHoras;
        return {
            docenteId,
            jornadaHoras: docente.jornadaHoras,
            horasAsignadas,
            excede,
            cursos
        };
    }
    async resolverAnio(requiereEscritura) {
        const id = this.anioLectivoCls.id();
        const anio = id ? await this.aniosService.findById(id) : await this.aniosService.findEnCurso();
        if (requiereEscritura && anio.estado === "cerrado") {
            throw new _common.BadRequestException(_constants.MENSAJES_CARGA_ACADEMICA.ANIO_CERRADO);
        }
        return anio;
    }
    constructor(cargaRepo, docentesRepo, aniosService, anioLectivoCls, auditService, cacheService){
        this.cargaRepo = cargaRepo;
        this.docentesRepo = docentesRepo;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.auditService = auditService;
        this.cacheService = cacheService;
    }
};
CargaAcademicaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.CargaAcademicaRepository === "undefined" ? Object : _repositories.CargaAcademicaRepository,
        typeof _docentes.DocentesRepository === "undefined" ? Object : _docentes.DocentesRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], CargaAcademicaService);

//# sourceMappingURL=carga-academica.service.js.map