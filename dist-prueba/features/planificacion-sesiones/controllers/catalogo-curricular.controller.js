"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogoCurricularController", {
    enumerable: true,
    get: function() {
        return CatalogoCurricularController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _catalogocurricularservice = require("../services/catalogo-curricular.service");
const _constants1 = require("../constants");
const _dto = require("../dto");
const _planificacionsesionescontroller = require("./planificacion-sesiones.controller");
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
let CatalogoCurricularController = class CatalogoCurricularController {
    areas() {
        return this.service.areas();
    }
    competencias(query) {
        return this.service.competencias(query.area);
    }
    desempenos(id, query) {
        return this.service.desempenos(id, query.grado);
    }
    enfoques() {
        return this.service.enfoques();
    }
    opciones(tipo) {
        const valido = _constants1.TIPOS_OPCION_CATALOGO.find((t)=>t === tipo);
        return this.service.opciones(valido);
    }
    crearDesempeno(dto, usuario) {
        return this.service.crearDesempeno(dto, (0, _planificacionsesionescontroller.actorDe)(usuario));
    }
    editarDesempeno(id, dto, usuario) {
        return this.service.editarDesempeno(id, dto.texto, (0, _planificacionsesionescontroller.actorDe)(usuario));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("areas"),
    (0, _decorators.MenuAccess)(_constants.MENU_PLANIFICACION_SESIONES, _constants.MENU_CATALOGO_CURRICULAR, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Áreas curriculares"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularController.prototype, "areas", null);
_ts_decorate([
    (0, _common.Get)("competencias"),
    (0, _decorators.MenuAccess)(_constants.MENU_PLANIFICACION_SESIONES, _constants.MENU_CATALOGO_CURRICULAR, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Competencias con sus capacidades (filtro opcional por área)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CompetenciasQueryDto === "undefined" ? Object : _dto.CompetenciasQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularController.prototype, "competencias", null);
_ts_decorate([
    (0, _common.Get)("competencias/:id/desempenos"),
    (0, _decorators.MenuAccess)(_constants.MENU_PLANIFICACION_SESIONES, _constants.MENU_CATALOGO_CURRICULAR, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Desempeños de una competencia, por grado (1 a 5)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.DesempenosQueryDto === "undefined" ? Object : _dto.DesempenosQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularController.prototype, "desempenos", null);
_ts_decorate([
    (0, _common.Get)("enfoques"),
    (0, _decorators.MenuAccess)(_constants.MENU_PLANIFICACION_SESIONES, _constants.MENU_CATALOGO_CURRICULAR, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Enfoques transversales con sus valores y acciones observables"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularController.prototype, "enfoques", null);
_ts_decorate([
    (0, _common.Get)("opciones"),
    (0, _decorators.MenuAccess)(_constants.MENU_PLANIFICACION_SESIONES, _constants.MENU_CATALOGO_CURRICULAR, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Listas del modelo de sesión (niveles de logro, instrumentos, momentos…)"
    }),
    _ts_param(0, (0, _common.Query)("tipo")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularController.prototype, "opciones", null);
_ts_decorate([
    (0, _common.Post)("desempenos"),
    (0, _decorators.MenuAccess)(_constants.MENU_CATALOGO_CURRICULAR),
    (0, _swagger.ApiOperation)({
        summary: "Agregar un desempeño al catálogo"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CrearDesempenoDto === "undefined" ? Object : _dto.CrearDesempenoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularController.prototype, "crearDesempeno", null);
_ts_decorate([
    (0, _common.Patch)("desempenos/:id"),
    (0, _decorators.MenuAccess)(_constants.MENU_CATALOGO_CURRICULAR),
    (0, _swagger.ApiOperation)({
        summary: "Corregir el texto de un desempeño (no altera lo ya planificado)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.EditarDesempenoDto === "undefined" ? Object : _dto.EditarDesempenoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularController.prototype, "editarDesempeno", null);
CatalogoCurricularController = _ts_decorate([
    (0, _swagger.ApiTags)("Catálogo curricular"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("catalogo-curricular"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _catalogocurricularservice.CatalogoCurricularService === "undefined" ? Object : _catalogocurricularservice.CatalogoCurricularService
    ])
], CatalogoCurricularController);

//# sourceMappingURL=catalogo-curricular.controller.js.map