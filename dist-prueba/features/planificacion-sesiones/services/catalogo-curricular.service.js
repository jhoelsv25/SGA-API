"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogoCurricularService", {
    enumerable: true,
    get: function() {
        return CatalogoCurricularService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../constants");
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
let CatalogoCurricularService = class CatalogoCurricularService {
    areas() {
        return this.repository.areas();
    }
    competencias(area) {
        return this.repository.competencias(area);
    }
    async desempenos(competenciaId, grado) {
        if (grado !== undefined && (grado < _constants.GRADO_MINIMO || grado > _constants.GRADO_MAXIMO)) {
            throw new _common.BadRequestException("El grado debe estar entre 1 y 5.");
        }
        if (!await this.repository.competenciaExiste(competenciaId)) {
            throw new _common.NotFoundException(_constants.MENSAJES_PLANIFICACION.COMPETENCIA_NO_ENCONTRADA);
        }
        return await this.repository.desempenos(competenciaId, grado);
    }
    enfoques() {
        return this.repository.enfoques();
    }
    opciones(tipo) {
        return this.repository.opciones(tipo);
    }
    async crearDesempeno(dto, actor) {
        if (!await this.repository.competenciaExiste(dto.competenciaId)) {
            throw new _common.NotFoundException(_constants.MENSAJES_PLANIFICACION.COMPETENCIA_NO_ENCONTRADA);
        }
        const id = await this.repository.crearDesempeno(dto.competenciaId, dto.grado, dto.texto.trim());
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "crear",
            tabla: "desempenos_curriculares",
            registroId: id,
            valorNuevo: {
                competenciaId: dto.competenciaId,
                grado: dto.grado
            },
            valorAnterior: null
        });
        return await this.repository.desempeno(id);
    }
    /** Las planificaciones ya hechas conservan el texto con el que se guardaron. */ async editarDesempeno(id, texto, actor) {
        const actual = await this.repository.desempeno(id);
        if (!actual) throw new _common.NotFoundException(_constants.MENSAJES_PLANIFICACION.DESEMPENO_CATALOGO_NO_ENCONTRADO);
        await this.repository.actualizarDesempeno(id, texto.trim());
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "desempenos_curriculares",
            registroId: id,
            valorNuevo: {
                texto: texto.trim()
            },
            valorAnterior: {
                texto: actual.texto
            }
        });
        return await this.repository.desempeno(id);
    }
    constructor(repository, auditService){
        this.repository = repository;
        this.auditService = auditService;
    }
};
CatalogoCurricularService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.PlanificacionSesionesRepository === "undefined" ? Object : _repositories.PlanificacionSesionesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], CatalogoCurricularService);

//# sourceMappingURL=catalogo-curricular.service.js.map