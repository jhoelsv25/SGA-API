"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogoCurricularAltasService", {
    enumerable: true,
    get: function() {
        return CatalogoCurricularAltasService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../../catalogos/constants");
const _utils = require("../../catalogos/utils");
const _constants1 = require("../constants");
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
let CatalogoCurricularAltasService = class CatalogoCurricularAltasService {
    async crearCompetencia(dto, actor) {
        // Sin área, la competencia es transversal
        const areaId = dto.areaCodigo ? await this.repository.areaId(dto.areaCodigo) : null;
        if (dto.areaCodigo && !areaId) {
            throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.AREA_NO_ENCONTRADA);
        }
        return await this.crear({
            nivel: "competencia",
            nombre: dto.nombre,
            areaId
        }, actor);
    }
    crearEnfoque(nombre, actor) {
        return this.crear({
            nivel: "enfoque",
            nombre
        }, actor);
    }
    /** Capacidad de una competencia o valor de un enfoque. */ async crearHijo(nivel, padreId, nombre, actor) {
        await this.exigir(nivel === "capacidad" ? "competencia" : "enfoque", padreId);
        return await this.crear({
            nivel,
            padreId,
            nombre
        }, actor);
    }
    /** Las sesiones ya planificadas conservan su texto. */ async cambiarActivo(nivel, id, activo, actor) {
        const actual = await this.exigir(nivel, id);
        await this.repository.cambiarActivo(nivel, id, activo);
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: _constants1.TABLA_DE_NIVEL[nivel],
            registroId: id,
            valorNuevo: {
                activo
            },
            valorAnterior: {
                nombre: actual.nombre,
                activo: actual.activo
            }
        });
        return {
            mensaje: _constants.MENSAJES_TABLAS.ACTUALIZADO,
            id
        };
    }
    async crear(datos, actor) {
        const nuevo = {
            ...datos,
            nombre: datos.nombre.trim()
        };
        const usados = (await this.repository.nombres(nuevo)).map(_utils.nombreComparable);
        if (usados.includes((0, _utils.nombreComparable)(nuevo.nombre))) {
            throw new _common.ConflictException(_constants.MENSAJES_TABLAS.NOMBRE_REPETIDO);
        }
        const id = await this.repository.insertar(nuevo);
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "crear",
            tabla: _constants1.TABLA_DE_NIVEL[nuevo.nivel],
            registroId: id,
            valorNuevo: {
                ...nuevo
            },
            valorAnterior: null
        });
        return {
            mensaje: _constants.MENSAJES_TABLAS.CREADO,
            id
        };
    }
    async exigir(nivel, id) {
        const actual = await this.repository.elemento(nivel, id);
        if (!actual) throw new _common.NotFoundException(_constants.MENSAJES_TABLAS.VALOR_NO_ENCONTRADO);
        return actual;
    }
    constructor(repository, auditService){
        this.repository = repository;
        this.auditService = auditService;
    }
};
CatalogoCurricularAltasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.CatalogoCurricularAltasRepository === "undefined" ? Object : _repositories.CatalogoCurricularAltasRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], CatalogoCurricularAltasService);

//# sourceMappingURL=catalogo-curricular-altas.service.js.map