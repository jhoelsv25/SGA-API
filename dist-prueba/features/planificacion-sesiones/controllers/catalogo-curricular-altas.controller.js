"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogoCurricularAltasController", {
    enumerable: true,
    get: function() {
        return CatalogoCurricularAltasController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _dto = require("../dto");
const _catalogocurricularaltasservice = require("../services/catalogo-curricular-altas.service");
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
let CatalogoCurricularAltasController = class CatalogoCurricularAltasController {
    crearCompetencia(dto, u) {
        return this.service.crearCompetencia(dto, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    crearCapacidad(id, dto, u) {
        return this.service.crearHijo("capacidad", id, dto.nombre, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    crearEnfoque(dto, u) {
        return this.service.crearEnfoque(dto.nombre, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    crearValor(id, dto, u) {
        return this.service.crearHijo("valor", id, dto.nombre, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    competencia(id, dto, u) {
        return this.service.cambiarActivo("competencia", id, dto.activo, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    capacidad(id, dto, u) {
        return this.service.cambiarActivo("capacidad", id, dto.activo, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    enfoque(id, dto, u) {
        return this.service.cambiarActivo("enfoque", id, dto.activo, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    valor(id, dto, u) {
        return this.service.cambiarActivo("valor", id, dto.activo, (0, _planificacionsesionescontroller.actorDe)(u));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Post)("competencias"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar una competencia (sin área es transversal)"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CrearCompetenciaDto === "undefined" ? Object : _dto.CrearCompetenciaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "crearCompetencia", null);
_ts_decorate([
    (0, _common.Post)("competencias/:id/capacidades"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar una capacidad"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.NombreCapacidadDto === "undefined" ? Object : _dto.NombreCapacidadDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "crearCapacidad", null);
_ts_decorate([
    (0, _common.Post)("enfoques"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar un enfoque transversal"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.NombreCurricularDto === "undefined" ? Object : _dto.NombreCurricularDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "crearEnfoque", null);
_ts_decorate([
    (0, _common.Post)("enfoques/:id/valores"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar un valor de un enfoque"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.NombreCurricularDto === "undefined" ? Object : _dto.NombreCurricularDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "crearValor", null);
_ts_decorate([
    (0, _common.Patch)("competencias/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Dar de baja o activar una competencia"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActivoCurricularDto === "undefined" ? Object : _dto.ActivoCurricularDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "competencia", null);
_ts_decorate([
    (0, _common.Patch)("capacidades/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Dar de baja o activar una capacidad"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActivoCurricularDto === "undefined" ? Object : _dto.ActivoCurricularDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "capacidad", null);
_ts_decorate([
    (0, _common.Patch)("enfoques/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Dar de baja o activar un enfoque"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActivoCurricularDto === "undefined" ? Object : _dto.ActivoCurricularDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "enfoque", null);
_ts_decorate([
    (0, _common.Patch)("valores-enfoque/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Dar de baja o activar un valor"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActivoCurricularDto === "undefined" ? Object : _dto.ActivoCurricularDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CatalogoCurricularAltasController.prototype, "valor", null);
CatalogoCurricularAltasController = _ts_decorate([
    (0, _swagger.ApiTags)("Catálogo curricular"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_CATALOGO_CURRICULAR),
    (0, _common.Controller)("catalogo-curricular"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _catalogocurricularaltasservice.CatalogoCurricularAltasService === "undefined" ? Object : _catalogocurricularaltasservice.CatalogoCurricularAltasService
    ])
], CatalogoCurricularAltasController);

//# sourceMappingURL=catalogo-curricular-altas.controller.js.map