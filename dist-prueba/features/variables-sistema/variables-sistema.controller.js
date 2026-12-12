"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "VariablesSistemaController", {
    enumerable: true,
    get: function() {
        return VariablesSistemaController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _variablessistemaservice = require("./variables-sistema.service");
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
let VariablesSistemaController = class VariablesSistemaController {
    async listVigentes(modulo) {
        return this.service.listVigentes(modulo);
    }
    async getByCodigo(codigo) {
        return this.service.getByCodigo(codigo);
    }
    async getHistorial(codigo) {
        return this.service.getHistorial(codigo);
    }
    // Va antes de las rutas con «:codigo» para que no la capturen.
    async actualizarPesosNota(dto, user, clientInfo) {
        return this.service.actualizarPesosNota(dto, user.id, clientInfo.ip);
    }
    async updatePut(codigo, dto, user, clientInfo) {
        return this.service.update(codigo, dto, user.id, clientInfo.ip);
    }
    async updatePatch(codigo, dto, user, clientInfo) {
        return this.service.update(codigo, dto, user.id, clientInfo.ip);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.variables.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar variables de configuración vigentes del sistema"
    }),
    (0, _swagger.ApiQuery)({
        name: "modulo",
        required: false,
        description: "Filtrar por módulo específico"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Lista de variables vigentes",
        type: [
            _dto.VariableSistemaResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("modulo")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], VariablesSistemaController.prototype, "listVigentes", null);
_ts_decorate([
    (0, _common.Get)(":codigo"),
    (0, _permisos.Permiso)("permiso.variables.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar valor vigente de una variable de configuración"
    }),
    (0, _swagger.ApiParam)({
        name: "codigo",
        example: "sesion.tolerancia_ingreso_min"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Detalle de la variable vigente",
        type: _dto.VariableSistemaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("codigo")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], VariablesSistemaController.prototype, "getByCodigo", null);
_ts_decorate([
    (0, _common.Get)(":codigo/historial"),
    (0, _permisos.Permiso)("permiso.variables.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar historial de versiones de una variable"
    }),
    (0, _swagger.ApiParam)({
        name: "codigo",
        example: "sesion.tolerancia_ingreso_min"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Historial cronológico de cambios de la variable",
        type: [
            _dto.VariableSistemaResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Param)("codigo")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], VariablesSistemaController.prototype, "getHistorial", null);
_ts_decorate([
    (0, _common.Put)("pesos-nota"),
    (0, _decorators.Roles)("Administrador"),
    (0, _swagger.ApiOperation)({
        summary: "Guardar los cuatro pesos de la nota, que suman 100 %"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PesosNotaDto === "undefined" ? Object : _dto.PesosNotaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], VariablesSistemaController.prototype, "actualizarPesosNota", null);
_ts_decorate([
    (0, _common.Put)(":codigo"),
    (0, _decorators.Roles)("Administrador"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar variable de configuración (Solo Administrador)"
    }),
    (0, _swagger.ApiParam)({
        name: "codigo",
        example: "sesion.tolerancia_ingreso_min"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Variable actualizada y versionada con éxito",
        type: _dto.VariableSistemaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("codigo")),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateVariableDto === "undefined" ? Object : _dto.UpdateVariableDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], VariablesSistemaController.prototype, "updatePut", null);
_ts_decorate([
    (0, _common.Patch)(":codigo"),
    (0, _decorators.Roles)("Administrador"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar variable de configuración (Solo Administrador)"
    }),
    (0, _swagger.ApiParam)({
        name: "codigo",
        example: "sesion.tolerancia_ingreso_min"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Variable actualizada y versionada con éxito",
        type: _dto.VariableSistemaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("codigo")),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateVariableDto === "undefined" ? Object : _dto.UpdateVariableDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], VariablesSistemaController.prototype, "updatePatch", null);
VariablesSistemaController = _ts_decorate([
    (0, _swagger.ApiTags)("Variables del Sistema"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("variables-sistema"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService
    ])
], VariablesSistemaController);

//# sourceMappingURL=variables-sistema.controller.js.map