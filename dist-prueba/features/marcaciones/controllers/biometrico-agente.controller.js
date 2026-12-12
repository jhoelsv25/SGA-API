"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BiometricoAgenteController", {
    enumerable: true,
    get: function() {
        return BiometricoAgenteController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../../common/decorators");
const _dto = require("../../biometrico/dto");
const _biometricoapikeyguard = require("../../biometrico/guards/biometrico-api-key.guard");
const _biometricoagenteservice = require("../services/biometrico-agente.service");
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
let BiometricoAgenteController = class BiometricoAgenteController {
    obtenerProgramacion() {
        return this.service.obtenerProgramacion();
    }
    listarSincronizaciones() {
        return this.service.listarSincronizaciones();
    }
    sincronizar(dto) {
        return this.service.sincronizar(dto);
    }
    sincronizarUsuarios(dto) {
        return this.service.sincronizarUsuarios(dto);
    }
    solicitarEquipo(dto, clientInfo) {
        return this.service.solicitarEquipo(dto, clientInfo.ip);
    }
    estadoEquipo(query) {
        return this.service.estadoEquipo(query.cuenta, query.equipoHash);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("programacion"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener horas programadas de sincronización para SGA-NET-BIOMETRICO"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ProgramacionResponseDto
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoAgenteController.prototype, "obtenerProgramacion", null);
_ts_decorate([
    (0, _common.Get)("sincronizaciones"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener punto de última sincronización por reloj para SGA-NET-BIOMETRICO"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.SincronizacionRelojResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoAgenteController.prototype, "listarSincronizaciones", null);
_ts_decorate([
    (0, _common.Post)("sincronizar"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Recibir lote de marcaciones desde SGA-NET-BIOMETRICO y procesar asistencia"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.SincronizarBiometricoResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SincronizarBiometricoDto === "undefined" ? Object : _dto.SincronizarBiometricoDto
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoAgenteController.prototype, "sincronizar", null);
_ts_decorate([
    (0, _common.Post)("usuarios"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Recibir la foto completa de los usuarios del reloj (solo lectura; sin claves ni huellas)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.SincronizarUsuariosRelojResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SincronizarUsuariosRelojDto === "undefined" ? Object : _dto.SincronizarUsuariosRelojDto
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoAgenteController.prototype, "sincronizarUsuarios", null);
_ts_decorate([
    (0, _common.Post)("equipo/solicitar"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Solicitar la aprobación del equipo del programa (idempotente por cuenta + equipoHash)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EstadoEquipoAgenteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 403,
        description: "Cuenta inactiva o eliminada"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Cuenta inexistente"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SolicitarEquipoAgenteDto === "undefined" ? Object : _dto.SolicitarEquipoAgenteDto,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoAgenteController.prototype, "solicitarEquipo", null);
_ts_decorate([
    (0, _common.Get)("equipo/estado"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar el estado de aprobación del equipo y marcar su último acceso"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EstadoEquipoAgenteResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 403,
        description: "Cuenta inactiva o eliminada"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Cuenta inexistente o equipo sin solicitud"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.EstadoEquipoAgenteQueryDto === "undefined" ? Object : _dto.EstadoEquipoAgenteQueryDto
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoAgenteController.prototype, "estadoEquipo", null);
BiometricoAgenteController = _ts_decorate([
    (0, _swagger.ApiTags)("Agente Biométrico (RF-022)"),
    (0, _swagger.ApiHeader)({
        name: _biometricoapikeyguard.HEADER_BIOMETRICO_KEY,
        required: true,
        description: "Clave compartida del agente biométrico (BIOMETRICO_API_KEY)"
    }),
    (0, _decorators.Public)(),
    (0, _common.UseGuards)(_biometricoapikeyguard.BiometricoApiKeyGuard),
    (0, _common.Controller)("biometrico/agente"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _biometricoagenteservice.BiometricoAgenteService === "undefined" ? Object : _biometricoagenteservice.BiometricoAgenteService
    ])
], BiometricoAgenteController);

//# sourceMappingURL=biometrico-agente.controller.js.map