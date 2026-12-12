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
    get NotificacionResponseDto () {
        return NotificacionResponseDto;
    },
    get PaginatedNotificacionesResponseDto () {
        return PaginatedNotificacionesResponseDto;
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
let NotificacionResponseDto = class NotificacionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], NotificacionResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440001"
    }),
    _ts_metadata("design:type", String)
], NotificacionResponseDto.prototype, "usuarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Matrícula Registrada con Éxito"
    }),
    _ts_metadata("design:type", String)
], NotificacionResponseDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "El estudiante Juan Pérez fue matriculado en 1.° A."
    }),
    _ts_metadata("design:type", String)
], NotificacionResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "informacion",
        enum: [
            "informacion",
            "alerta",
            "recordatorio"
        ]
    }),
    _ts_metadata("design:type", String)
], NotificacionResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "/admin/enrollment/550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", Object)
], NotificacionResponseDto.prototype, "enlaceUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], NotificacionResponseDto.prototype, "comunicadoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], NotificacionResponseDto.prototype, "sesionClaseId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], NotificacionResponseDto.prototype, "leida", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-03-01 10:30:00"
    }),
    _ts_metadata("design:type", Object)
], NotificacionResponseDto.prototype, "leidaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-01 10:00:00"
    }),
    _ts_metadata("design:type", String)
], NotificacionResponseDto.prototype, "creadoEn", void 0);
let PaginatedNotificacionesResponseDto = class PaginatedNotificacionesResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            NotificacionResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedNotificacionesResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 3,
        description: "Total de notificaciones no leídas del usuario"
    }),
    _ts_metadata("design:type", Number)
], PaginatedNotificacionesResponseDto.prototype, "unreadCount", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la siguiente página, o null si es la última"
    }),
    _ts_metadata("design:type", Object)
], PaginatedNotificacionesResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedNotificacionesResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], PaginatedNotificacionesResponseDto.prototype, "limit", void 0);

//# sourceMappingURL=notificacion-response.dto.js.map