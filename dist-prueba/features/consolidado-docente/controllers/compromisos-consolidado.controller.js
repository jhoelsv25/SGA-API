"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CompromisosConsolidadoController", {
    enumerable: true,
    get: function() {
        return CompromisosConsolidadoController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _compromisosconsolidadoservice = require("../services/compromisos-consolidado.service");
const _dto = require("../dto");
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
function actorDe(usuario) {
    return {
        id: usuario.id,
        roleId: usuario.roleId,
        role: usuario.role,
        personaId: usuario.personaId
    };
}
let CompromisosConsolidadoController = class CompromisosConsolidadoController {
    registrar(dto, usuario) {
        return this.service.registrar(dto, actorDe(usuario));
    }
    listar(query, usuario) {
        return this.service.listar(query.consolidadoId, actorDe(usuario));
    }
    detalle(compromisoId, usuario) {
        return this.service.detalle(compromisoId, actorDe(usuario));
    }
    cerrar(compromisoId, dto, usuario) {
        return this.service.cerrar(compromisoId, dto, actorDe(usuario));
    }
    reprogramar(compromisoId, dto, usuario) {
        return this.service.reprogramar(compromisoId, dto, actorDe(usuario));
    }
    anular(compromisoId, dto, usuario) {
        return this.service.anular(compromisoId, dto, actorDe(usuario));
    }
    enterado(compromisoId, usuario) {
        return this.service.marcarEnterado(compromisoId, actorDe(usuario));
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    (0, _swagger.ApiOperation)({
        summary: "Registrar un compromiso de mejora sobre un consolidado"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.RegistrarCompromisoDto === "undefined" ? Object : _dto.RegistrarCompromisoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CompromisosConsolidadoController.prototype, "registrar", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES, _constants.MENU_MI_SEGUIMIENTO),
    (0, _swagger.ApiOperation)({
        summary: "Compromisos vigentes del docente en el bimestre del consolidado"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ListarCompromisosQueryDto === "undefined" ? Object : _dto.ListarCompromisosQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CompromisosConsolidadoController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Get)(":compromisoId"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES, _constants.MENU_MI_SEGUIMIENTO),
    (0, _swagger.ApiOperation)({
        summary: "Detalle del compromiso; el historial de versiones no lo ve el docente"
    }),
    _ts_param(0, (0, _common.Param)("compromisoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CompromisosConsolidadoController.prototype, "detalle", null);
_ts_decorate([
    (0, _common.Patch)(":compromisoId/cerrar"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar el compromiso como cumplido o no cumplido"
    }),
    _ts_param(0, (0, _common.Param)("compromisoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CerrarCompromisoDto === "undefined" ? Object : _dto.CerrarCompromisoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CompromisosConsolidadoController.prototype, "cerrar", null);
_ts_decorate([
    (0, _common.Patch)(":compromisoId/reprogramar"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar la fecha de revisión o la descripción (crea una versión nueva)"
    }),
    _ts_param(0, (0, _common.Param)("compromisoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ReprogramarCompromisoDto === "undefined" ? Object : _dto.ReprogramarCompromisoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CompromisosConsolidadoController.prototype, "reprogramar", null);
_ts_decorate([
    (0, _common.Patch)(":compromisoId/anular"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES),
    (0, _swagger.ApiOperation)({
        summary: "Anular el compromiso con motivo (no se elimina)"
    }),
    _ts_param(0, (0, _common.Param)("compromisoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AnularCompromisoDto === "undefined" ? Object : _dto.AnularCompromisoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CompromisosConsolidadoController.prototype, "anular", null);
_ts_decorate([
    (0, _common.Post)(":compromisoId/enterado"),
    (0, _decorators.MenuAccess)(_constants.MENU_MI_SEGUIMIENTO),
    (0, _swagger.ApiOperation)({
        summary: "El docente confirma que está enterado (acuse con fecha y hora)"
    }),
    _ts_param(0, (0, _common.Param)("compromisoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], CompromisosConsolidadoController.prototype, "enterado", null);
CompromisosConsolidadoController = _ts_decorate([
    (0, _swagger.ApiTags)("Compromisos de consolidado"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("compromisos-consolidado"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _compromisosconsolidadoservice.CompromisosConsolidadoService === "undefined" ? Object : _compromisosconsolidadoservice.CompromisosConsolidadoService
    ])
], CompromisosConsolidadoController);

//# sourceMappingURL=compromisos-consolidado.controller.js.map