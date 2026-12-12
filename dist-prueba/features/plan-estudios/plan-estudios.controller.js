"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PlanEstudiosController", {
    enumerable: true,
    get: function() {
        return PlanEstudiosController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _planestudiosservice = require("./plan-estudios.service");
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
let PlanEstudiosController = class PlanEstudiosController {
    async getPlanByGrado(gradoId) {
        return this.service.getPlanByGrado(gradoId);
    }
    async addCurso(gradoId, dto, user, clientInfo) {
        return this.service.addCurso(gradoId, dto, user.id, clientInfo.ip);
    }
    async updateHoras(id, dto, user, clientInfo) {
        return this.service.updateHoras(id, dto, user.id, clientInfo.ip);
    }
    async removeCurso(id, user, clientInfo) {
        return this.service.removeCurso(id, user.id, clientInfo.ip);
    }
    async copyPlan(destinoGradoId, origenGradoId, user, clientInfo) {
        return this.service.copyPlan(origenGradoId, destinoGradoId, user.id, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(":gradoId"),
    (0, _permisos.Permiso)("permiso.plan_estudios.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener el plan de estudios y total de horas semanales de un grado"
    }),
    (0, _swagger.ApiParam)({
        name: "gradoId",
        description: "UUID del grado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Estructura del plan de estudios con asignaturas y total de horas",
        type: _dto.PlanEstudioResponseDto
    }),
    _ts_param(0, (0, _common.Param)("gradoId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], PlanEstudiosController.prototype, "getPlanByGrado", null);
_ts_decorate([
    (0, _common.Post)(":gradoId"),
    (0, _permisos.Permiso)("permiso.plan_estudios.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Agregar una asignatura con horas semanales al plan del grado"
    }),
    (0, _swagger.ApiParam)({
        name: "gradoId",
        description: "UUID del grado"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Asignatura agregada al plan de estudios",
        type: _dto.PlanEstudioItemDto
    }),
    _ts_param(0, (0, _common.Param)("gradoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AddCursoPlanDto === "undefined" ? Object : _dto.AddCursoPlanDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PlanEstudiosController.prototype, "addCurso", null);
_ts_decorate([
    (0, _common.Patch)(":id/horas"),
    (0, _permisos.Permiso)("permiso.plan_estudios.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar las horas semanales de una asignatura en el plan"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del registro de plan de estudios"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Horas semanales actualizadas",
        type: _dto.PlanEstudioItemDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateHorasPlanDto === "undefined" ? Object : _dto.UpdateHorasPlanDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PlanEstudiosController.prototype, "updateHoras", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _permisos.Permiso)("permiso.plan_estudios.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Quitar una asignatura del plan si no tiene carga académica en el grado (Solo Administrador)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del registro de plan de estudios"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Asignatura quitada del plan de estudios"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PlanEstudiosController.prototype, "removeCurso", null);
_ts_decorate([
    (0, _common.Post)(":destinoGradoId/copiar-de/:origenGradoId"),
    (0, _permisos.Permiso)("permiso.plan_estudios.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Copiar el plan de estudios de un grado origen a un grado destino"
    }),
    (0, _swagger.ApiParam)({
        name: "destinoGradoId",
        description: "UUID del grado que recibirá las asignaturas"
    }),
    (0, _swagger.ApiParam)({
        name: "origenGradoId",
        description: "UUID del grado fuente a copiar"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Plan copiado exitosamente"
    }),
    _ts_param(0, (0, _common.Param)("destinoGradoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("origenGradoId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PlanEstudiosController.prototype, "copyPlan", null);
PlanEstudiosController = _ts_decorate([
    (0, _swagger.ApiTags)("Plan de Estudios"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_CURRICULO),
    (0, _common.Controller)("plan-estudios"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _planestudiosservice.PlanEstudiosService === "undefined" ? Object : _planestudiosservice.PlanEstudiosService
    ])
], PlanEstudiosController);

//# sourceMappingURL=plan-estudios.controller.js.map