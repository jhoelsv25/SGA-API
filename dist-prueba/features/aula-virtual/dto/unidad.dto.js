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
    get ActualizarUnidadDto () {
        return ActualizarUnidadDto;
    },
    get CrearUnidadDto () {
        return CrearUnidadDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let CrearUnidadDto = class CrearUnidadDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 150,
        example: "Ecuaciones"
    }),
    (0, _classvalidator.IsString)({
        message: "El título debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título de la unidad."
    }),
    (0, _classvalidator.MaxLength)(150, {
        message: "El título no puede exceder los 150 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearUnidadDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 1000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000, {
        message: "La descripción no puede exceder los 1000 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearUnidadDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del bimestre"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "Seleccione el bimestre de la unidad."
    }),
    _ts_metadata("design:type", String)
], CrearUnidadDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-12"
    }),
    (0, _classvalidator.IsDateString)({}, {
        message: "Ingrese la fecha de inicio de la unidad."
    }),
    _ts_metadata("design:type", String)
], CrearUnidadDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-06-06"
    }),
    (0, _classvalidator.IsDateString)({}, {
        message: "Ingrese la fecha de fin de la unidad."
    }),
    _ts_metadata("design:type", String)
], CrearUnidadDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Posición dentro del curso; por defecto, al final."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    _ts_metadata("design:type", Number)
], CrearUnidadDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Visible para los estudiantes (por defecto sí)."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearUnidadDto.prototype, "publicada", void 0);
let ActualizarUnidadDto = class ActualizarUnidadDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 150
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título de la unidad."
    }),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], ActualizarUnidadDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 1000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], ActualizarUnidadDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del bimestre"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "Seleccione un bimestre válido."
    }),
    _ts_metadata("design:type", String)
], ActualizarUnidadDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], ActualizarUnidadDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], ActualizarUnidadDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    _ts_metadata("design:type", Number)
], ActualizarUnidadDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "false oculta la unidad a los estudiantes."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ActualizarUnidadDto.prototype, "publicada", void 0);

//# sourceMappingURL=unidad.dto.js.map