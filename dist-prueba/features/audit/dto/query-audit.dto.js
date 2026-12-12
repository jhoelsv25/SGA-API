"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get AUDIT_ACTIONS () {
        return AUDIT_ACTIONS;
    },
    get QueryAuditDto () {
        return QueryAuditDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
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
const AUDIT_ACTIONS = [
    "crear",
    "actualizar",
    "eliminar",
    "iniciar_sesion",
    "cerrar_sesion"
];
let QueryAuditDto = class QueryAuditDto {
    constructor(){
        this.limit = 50;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha inicial de consulta (YYYY-MM-DD o ISO). Por defecto: 7 días atrás.",
        example: "2026-10-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], QueryAuditDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha final de consulta (YYYY-MM-DD o ISO). Por defecto: hoy.",
        example: "2026-10-07"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], QueryAuditDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtro por usuario (UUID, nombre de usuario o 'Sistema')",
        example: "admin"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], QueryAuditDto.prototype, "usuario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtro por acción realizada",
        enum: AUDIT_ACTIONS,
        example: "actualizar"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(AUDIT_ACTIONS, {
        message: "La acción debe ser: crear, actualizar, eliminar, iniciar_sesion o cerrar_sesion"
    }),
    _ts_metadata("design:type", typeof AuditActionType === "undefined" ? Object : AuditActionType)
], QueryAuditDto.prototype, "accion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtro por entidad/tabla afectada (ej: usuarios, roles, menus)",
        example: "usuarios"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], QueryAuditDto.prototype, "entidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la siguiente página de resultados.",
        example: "eyJyZWdpc3RyYWRvRW4iOiIyMDI2LTEwLTA4IDA5OjMwOjAwIiwiaWQiOjE0MjUwfQ"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], QueryAuditDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Elementos por página (por defecto 50)",
        default: 50,
        minimum: 1,
        maximum: 100
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], QueryAuditDto.prototype, "limit", void 0);

//# sourceMappingURL=query-audit.dto.js.map