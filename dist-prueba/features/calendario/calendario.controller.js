"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CalendarioController", {
    enumerable: true,
    get: function() {
        return CalendarioController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../common/anio-lectivo");
const _decorators = require("../../common/decorators");
const _calendarioservice = require("./calendario.service");
const _constants = require("./constants");
const _dto = require("./dto");
const _bimestreabiertoguard = require("../cierre-bimestre/bimestre-abierto.guard");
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
let CalendarioController = class CalendarioController {
    consultar(anio, mes) {
        return this.calendarioService.consultar(mes !== undefined ? Number(mes) : undefined, anio !== undefined ? Number(anio) : undefined);
    }
    create(dto, user, clientInfo) {
        return this.calendarioService.create(dto, user.id, clientInfo.ip);
    }
    update(id, dto, user, clientInfo) {
        return this.calendarioService.update(id, dto, user.id, clientInfo.ip);
    }
    remove(id, user, clientInfo) {
        return this.calendarioService.remove(id, user.id, clientInfo.ip);
    }
    constructor(calendarioService){
        this.calendarioService = calendarioService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Eventos del año lectivo de trabajo en un mes, con los días sin clases"
    }),
    (0, _swagger.ApiQuery)({
        name: "anio",
        required: false,
        example: 2027
    }),
    (0, _swagger.ApiQuery)({
        name: "mes",
        required: false,
        example: 7
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CalendarioConsultaResponseDto
    }),
    _ts_param(0, (0, _common.Query)("anio")),
    _ts_param(1, (0, _common.Query)("mes")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], CalendarioController.prototype, "consultar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        desde: "fechaInicio",
        hasta: "fechaFin"
    }),
    (0, _common.Post)(),
    (0, _decorators.MenuAccess)(_constants.MENU_CALENDARIO),
    (0, _swagger.ApiOperation)({
        summary: "Registrar feriado, suspensión o actividad"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EventoCalendarioResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateEventoCalendarioDto === "undefined" ? Object : _dto.CreateEventoCalendarioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], CalendarioController.prototype, "create", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "evento",
        param: "id"
    }, {
        desde: "fechaInicio",
        hasta: "fechaFin"
    }),
    (0, _common.Patch)(":id"),
    (0, _decorators.MenuAccess)(_constants.MENU_CALENDARIO),
    (0, _swagger.ApiOperation)({
        summary: "Editar un evento del calendario"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EventoCalendarioResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateEventoCalendarioDto === "undefined" ? Object : _dto.UpdateEventoCalendarioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], CalendarioController.prototype, "update", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "evento",
        param: "id"
    }),
    (0, _common.Delete)(":id"),
    (0, _decorators.MenuAccess)(_constants.MENU_CALENDARIO),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar un evento del calendario"
    }),
    (0, _swagger.ApiResponse)({
        status: 200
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
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], CalendarioController.prototype, "remove", null);
CalendarioController = _ts_decorate([
    (0, _swagger.ApiTags)("Calendario"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se usa el año en curso."
    }),
    (0, _common.Controller)("calendario"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _calendarioservice.CalendarioService === "undefined" ? Object : _calendarioservice.CalendarioService
    ])
], CalendarioController);

//# sourceMappingURL=calendario.controller.js.map