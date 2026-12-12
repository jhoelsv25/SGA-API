"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditController", {
    enumerable: true,
    get: function() {
        return AuditController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _auditservice = require("./audit.service");
const _auditresponsedto = require("./dto/audit-response.dto");
const _queryauditdto = require("./dto/query-audit.dto");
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
let AuditController = class AuditController {
    async findAll(query) {
        return this.auditService.findAll(query);
    }
    async findById(id) {
        return this.auditService.findById(id);
    }
    updateForbidden() {
        throw new _common.MethodNotAllowedException("Los registros de auditoría son inmutables y no pueden ser modificados ni eliminados.");
    }
    patchForbidden() {
        throw new _common.MethodNotAllowedException("Los registros de auditoría son inmutables y no pueden ser modificados ni eliminados.");
    }
    deleteForbidden() {
        throw new _common.MethodNotAllowedException("Los registros de auditoría son inmutables y no pueden ser modificados ni eliminados.");
    }
    constructor(auditService){
        this.auditService = auditService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Consultar registros de la bitácora de auditoría con filtros y paginación"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _auditresponsedto.PaginatedAuditResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _queryauditdto.QueryAuditDto === "undefined" ? Object : _queryauditdto.QueryAuditDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuditController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle completo de un registro de auditoría con comparativa antes/después"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _auditresponsedto.AuditDetailResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Registro no encontrado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", Promise)
], AuditController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Put)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar edición de auditoría (Inmutable)"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AuditController.prototype, "updateForbidden", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar modificación parcial de auditoría (Inmutable)"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AuditController.prototype, "patchForbidden", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar eliminación de auditoría (Inmutable)"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AuditController.prototype, "deleteForbidden", null);
AuditController = _ts_decorate([
    (0, _swagger.ApiTags)("Seguridad - Bitácora de Auditoría"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.auditoria.consultar"),
    (0, _common.Controller)("audit"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], AuditController);

//# sourceMappingURL=audit.controller.js.map