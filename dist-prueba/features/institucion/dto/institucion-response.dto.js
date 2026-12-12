"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InstitucionResponseDto", {
    enumerable: true,
    get: function() {
        return InstitucionResponseDto;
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
let InstitucionResponseDto = class InstitucionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la institución"
    }),
    _ts_metadata("design:type", String)
], InstitucionResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre oficial de la institución"
    }),
    _ts_metadata("design:type", String)
], InstitucionResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código modular del MINEDU"
    }),
    _ts_metadata("design:type", String)
], InstitucionResponseDto.prototype, "codigoModular", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código del local escolar"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "codigoLocal", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de gestión",
        enum: _constants.GESTION_TYPES
    }),
    _ts_metadata("design:type", typeof _constants.GestionType === "undefined" ? Object : _constants.GestionType)
], InstitucionResponseDto.prototype, "tipoGestion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UGEL"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "ugel", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "DRE"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "dre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UGEL y DRE consolidada"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "ugelDre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Director general"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "director", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Dirección oficial"
    }),
    _ts_metadata("design:type", String)
], InstitucionResponseDto.prototype, "direccion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Distrito"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "distrito", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Provincia"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "provincia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Departamento"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "departamento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Teléfono"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "telefono", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Correo electrónico"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "correo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL del logo institucional"
    }),
    _ts_metadata("design:type", Object)
], InstitucionResponseDto.prototype, "logoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Radio de geocerca en metros"
    }),
    _ts_metadata("design:type", Number)
], InstitucionResponseDto.prototype, "radioGeocercaM", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación ISO-8601"
    }),
    _ts_metadata("design:type", String)
], InstitucionResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última actualización ISO-8601"
    }),
    _ts_metadata("design:type", String)
], InstitucionResponseDto.prototype, "actualizadoEn", void 0);

//# sourceMappingURL=institucion-response.dto.js.map