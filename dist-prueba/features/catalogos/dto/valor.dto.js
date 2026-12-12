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
    get ActualizarValorDto () {
        return ActualizarValorDto;
    },
    get CrearValorDto () {
        return CrearValorDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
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
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const FECHA_INVALIDA = "Indique una fecha válida (AAAA-MM-DD).";
const recortar = ({ value })=>typeof value === "string" ? value.trim().replace(/\s+/g, " ") : value;
let ActualizarValorDto = class ActualizarValorDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Padrastro"
    }),
    (0, _classvalidator.ValidateIf)((_, valor)=>valor !== undefined),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_TABLAS.NOMBRE_OBLIGATORIO
    }),
    (0, _classvalidator.MaxLength)(150, {
        message: "El nombre admite hasta 150 caracteres."
    }),
    _ts_metadata("design:type", String)
], ActualizarValorDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(0),
    (0, _classvalidator.Max)(999),
    _ts_metadata("design:type", Number)
], ActualizarValorDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "2027-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", Object)
], ActualizarValorDto.prototype, "vigenteDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "2027-12-31"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", Object)
], ActualizarValorDto.prototype, "vigenteHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ActualizarValorDto.prototype, "activo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Solo en los tipos de evento"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ActualizarValorDto.prototype, "suspendeClases", void 0);
let CrearValorDto = class CrearValorDto extends ActualizarValorDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Padrastro"
    }),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_TABLAS.NOMBRE_OBLIGATORIO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_TABLAS.NOMBRE_OBLIGATORIO
    }),
    (0, _classvalidator.MaxLength)(150, {
        message: "El nombre admite hasta 150 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearValorDto.prototype, "nombre", void 0);

//# sourceMappingURL=valor.dto.js.map