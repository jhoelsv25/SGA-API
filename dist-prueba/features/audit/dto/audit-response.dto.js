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
    get AuditDetailResponseDto () {
        return AuditDetailResponseDto;
    },
    get AuditDiffFieldDto () {
        return AuditDiffFieldDto;
    },
    get AuditLogItemDto () {
        return AuditLogItemDto;
    },
    get PaginatedAuditResponseDto () {
        return PaginatedAuditResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let AuditLogItemDto = class AuditLogItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID autoincremental del registro en bitácora",
        example: 104
    }),
    _ts_metadata("design:type", Number)
], AuditLogItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha y hora del servidor del evento (zona Lima)",
        example: "2026-10-05T19:30:00.000Z"
    }),
    _ts_metadata("design:type", String)
], AuditLogItemDto.prototype, "registradoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del usuario que ejecutó la acción (null si fue el Sistema)",
        example: "123e4567-e89b-12d3-a456-426614174000",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditLogItemDto.prototype, "usuarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del usuario o 'Sistema' si la acción fue automática",
        example: "admin"
    }),
    _ts_metadata("design:type", String)
], AuditLogItemDto.prototype, "usuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de acción realizada",
        example: "actualizar",
        enum: [
            "crear",
            "actualizar",
            "eliminar",
            "iniciar_sesion",
            "cerrar_sesion"
        ]
    }),
    _ts_metadata("design:type", String)
], AuditLogItemDto.prototype, "accion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Entidad/tabla afectada en el sistema",
        example: "usuarios"
    }),
    _ts_metadata("design:type", String)
], AuditLogItemDto.prototype, "entidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Identificador del registro afectado (UUID)",
        example: "123e4567-e89b-12d3-a456-426614174000",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditLogItemDto.prototype, "registroId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Dirección IP desde la que se ejecutó la acción",
        example: "192.168.1.10",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditLogItemDto.prototype, "direccionIp", void 0);
let AuditDiffFieldDto = class AuditDiffFieldDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del campo afectado",
        example: "estado"
    }),
    _ts_metadata("design:type", String)
], AuditDiffFieldDto.prototype, "campo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Valor previo del campo antes del cambio (null si fue creación)",
        example: "activo",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditDiffFieldDto.prototype, "valorAnterior", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Valor nuevo del campo después del cambio (null si fue eliminación)",
        example: "bloqueado",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditDiffFieldDto.prototype, "valorNuevo", void 0);
let AuditDetailResponseDto = class AuditDetailResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID autoincremental del registro",
        example: 104
    }),
    _ts_metadata("design:type", Number)
], AuditDetailResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha y hora del servidor",
        example: "2026-10-05T19:30:00.000Z"
    }),
    _ts_metadata("design:type", String)
], AuditDetailResponseDto.prototype, "registradoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del usuario",
        example: "123e4567-e89b-12d3-a456-426614174000",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditDetailResponseDto.prototype, "usuarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del usuario o 'Sistema'",
        example: "Sistema"
    }),
    _ts_metadata("design:type", String)
], AuditDetailResponseDto.prototype, "usuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Acción",
        example: "actualizar"
    }),
    _ts_metadata("design:type", String)
], AuditDetailResponseDto.prototype, "accion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Entidad afectada",
        example: "usuarios"
    }),
    _ts_metadata("design:type", String)
], AuditDetailResponseDto.prototype, "entidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del registro afectado",
        example: "123e4567-e89b-12d3-a456-426614174000",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditDetailResponseDto.prototype, "registroId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Dirección IP",
        example: "192.168.1.50",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditDetailResponseDto.prototype, "direccionIp", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Objeto con valores anteriores (sin credenciales)",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditDetailResponseDto.prototype, "valorAnterior", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Objeto con valores nuevos (sin credenciales)",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AuditDetailResponseDto.prototype, "valorNuevo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Comparativa campo a campo antes vs después",
        type: [
            AuditDiffFieldDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AuditDetailResponseDto.prototype, "diferencias", void 0);
let PaginatedAuditResponseDto = class PaginatedAuditResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Listado de eventos de auditoría",
        type: [
            AuditLogItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedAuditResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco para solicitar la siguiente página de resultados (o null si no hay más)",
        example: "eyJyZWdpc3RyYWRvRW4iOiIyMDI2LTEwLTA4IDA5OjMwOjAwIiwiaWQiOjE0MjUwfQ",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], PaginatedAuditResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si existen más registros en las siguientes páginas",
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedAuditResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Registros por página",
        example: 50
    }),
    _ts_metadata("design:type", Number)
], PaginatedAuditResponseDto.prototype, "limit", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje informativo (ej. cuando no hay resultados)",
        example: "No hay registros de auditoría para los filtros seleccionados."
    }),
    _ts_metadata("design:type", String)
], PaginatedAuditResponseDto.prototype, "mensaje", void 0);

//# sourceMappingURL=audit-response.dto.js.map