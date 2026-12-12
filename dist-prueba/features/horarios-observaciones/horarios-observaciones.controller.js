"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosObservacionesController", {
    enumerable: true,
    get: function() {
        return HorariosObservacionesController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _horariosobservacionesservice = require("./horarios-observaciones.service");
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
let HorariosObservacionesController = class HorariosObservacionesController {
    async listar(seccionId) {
        return this.service.listarPorSeccion(seccionId);
    }
    async crear(seccionId, dto, usuario, clientInfo) {
        return this.service.crear(seccionId, dto, usuario, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("seccion/:seccionId/observaciones"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _swagger.ApiOperation)({
        summary: "Listar histórico de notas y observaciones del horario de una sección"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Histórico de observaciones del horario",
        type: [
            _dto.ObservacionHorarioResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosObservacionesController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Post)("seccion/:seccionId/observaciones"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _swagger.ApiOperation)({
        summary: "Agregar una nota u observación al histórico del horario de una sección o bloque"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Observación registrada en el histórico",
        type: _dto.ObservacionHorarioResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CrearObservacionHorarioDto === "undefined" ? Object : _dto.CrearObservacionHorarioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosObservacionesController.prototype, "crear", null);
HorariosObservacionesController = _ts_decorate([
    (0, _swagger.ApiTags)("Horarios - Observaciones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("horarios"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _horariosobservacionesservice.HorariosObservacionesService === "undefined" ? Object : _horariosobservacionesservice.HorariosObservacionesService
    ])
], HorariosObservacionesController);

//# sourceMappingURL=horarios-observaciones.controller.js.map