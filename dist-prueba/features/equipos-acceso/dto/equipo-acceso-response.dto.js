"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquipoAccesoResponseDto", {
    enumerable: true,
    get: function() {
        return EquipoAccesoResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _constants = require("../constants");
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
let EquipoAccesoResponseDto = class EquipoAccesoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la solicitud (UUID)"
    }),
    _ts_metadata("design:type", String)
], EquipoAccesoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del usuario que inicia sesión desde el equipo"
    }),
    _ts_metadata("design:type", String)
], EquipoAccesoResponseDto.prototype, "usuarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de usuario"
    }),
    _ts_metadata("design:type", String)
], EquipoAccesoResponseDto.prototype, "nombreUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre que reporta el equipo"
    }),
    _ts_metadata("design:type", String)
], EquipoAccesoResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Plataforma: 0 otro, 1 Windows, 2 Android, 3 web"
    }),
    _ts_metadata("design:type", Number)
], EquipoAccesoResponseDto.prototype, "plataforma", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado: 1 pendiente, 2 autorizado, 3 rechazado, 4 revocado",
        enum: _constants.ESTADOS_EQUIPO_ACCESO
    }),
    _ts_metadata("design:type", typeof _constants.EstadoEquipoAcceso === "undefined" ? Object : _constants.EstadoEquipoAcceso)
], EquipoAccesoResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cuándo se solicitó (ISO-8601)"
    }),
    _ts_metadata("design:type", String)
], EquipoAccesoResponseDto.prototype, "solicitadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cuándo se resolvió (ISO-8601)"
    }),
    _ts_metadata("design:type", Object)
], EquipoAccesoResponseDto.prototype, "resueltoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Usuario que resolvió"
    }),
    _ts_metadata("design:type", Object)
], EquipoAccesoResponseDto.prototype, "resueltoPor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Motivo del rechazo o la revocación"
    }),
    _ts_metadata("design:type", Object)
], EquipoAccesoResponseDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Último ingreso desde el equipo (ISO-8601)"
    }),
    _ts_metadata("design:type", Object)
], EquipoAccesoResponseDto.prototype, "ultimoAcceso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha límite de la autorización (ISO-8601)"
    }),
    _ts_metadata("design:type", Object)
], EquipoAccesoResponseDto.prototype, "vigenteHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "IP desde la que se solicitó"
    }),
    _ts_metadata("design:type", Object)
], EquipoAccesoResponseDto.prototype, "ip", void 0);

//# sourceMappingURL=equipo-acceso-response.dto.js.map