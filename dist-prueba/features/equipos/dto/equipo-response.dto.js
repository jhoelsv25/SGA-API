"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquipoResponseDto", {
    enumerable: true,
    get: function() {
        return EquipoResponseDto;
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
let EquipoResponseDto = class EquipoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del equipo (UUID)"
    }),
    _ts_metadata("design:type", String)
], EquipoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del equipo"
    }),
    _ts_metadata("design:type", String)
], EquipoResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Ubicación física"
    }),
    _ts_metadata("design:type", String)
], EquipoResponseDto.prototype, "ubicacion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de equipo",
        enum: _constants.EQUIPO_TIPOS
    }),
    _ts_metadata("design:type", typeof _constants.EquipoTipo === "undefined" ? Object : _constants.EquipoTipo)
], EquipoResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Propósito del equipo",
        enum: _constants.EQUIPO_PROPOSITOS
    }),
    _ts_metadata("design:type", typeof _constants.EquipoProposito === "undefined" ? Object : _constants.EquipoProposito)
], EquipoResponseDto.prototype, "proposito", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Usuarios permitidos"
    }),
    _ts_metadata("design:type", String)
], EquipoResponseDto.prototype, "usuariosPermitidos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Número de serie"
    }),
    _ts_metadata("design:type", Object)
], EquipoResponseDto.prototype, "numeroSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si el equipo ya fue autorizado"
    }),
    _ts_metadata("design:type", Boolean)
], EquipoResponseDto.prototype, "autorizado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de autorización ISO-8601"
    }),
    _ts_metadata("design:type", Object)
], EquipoResponseDto.prototype, "autorizadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del usuario que autorizó el equipo"
    }),
    _ts_metadata("design:type", Object)
], EquipoResponseDto.prototype, "autorizadoPorId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si el equipo está activo"
    }),
    _ts_metadata("design:type", Boolean)
], EquipoResponseDto.prototype, "activo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Último acceso registrado"
    }),
    _ts_metadata("design:type", Object)
], EquipoResponseDto.prototype, "ultimoAcceso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación ISO-8601"
    }),
    _ts_metadata("design:type", String)
], EquipoResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última actualización ISO-8601"
    }),
    _ts_metadata("design:type", String)
], EquipoResponseDto.prototype, "actualizadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Computadora que hoy opera el kiosko"
    }),
    _ts_metadata("design:type", Object)
], EquipoResponseDto.prototype, "computadora", void 0);

//# sourceMappingURL=equipo-response.dto.js.map