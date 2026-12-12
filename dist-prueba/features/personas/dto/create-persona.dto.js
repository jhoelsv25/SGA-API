"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreatePersonaDto", {
    enumerable: true,
    get: function() {
        return CreatePersonaDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let CreatePersonaDto = class CreatePersonaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.TIPOS_DOCUMENTO,
        example: "dni",
        description: "Tipo de documento de identidad"
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_DOCUMENTO, {
        message: "Tipo de documento no válido. Valores permitidos: dni, carne_extranjeria, pasaporte, partida_nacimiento"
    }),
    _ts_metadata("design:type", typeof TipoDocumento === "undefined" ? Object : TipoDocumento)
], CreatePersonaDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "71234567",
        description: "Número de documento de identidad"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El número de documento es obligatorio."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.ValidateIf)((o)=>o.tipoDocumento === "dni"),
    (0, _classvalidator.Matches)(/^\d{8}$/, {
        message: "El DNI debe tener 8 dígitos."
    }),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Luis",
        description: "Nombres de la persona"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Los nombres son obligatorios."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "nombres", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Quispe",
        description: "Apellido paterno"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El apellido paterno es obligatorio."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(60),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "apellidoPaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Mamani",
        description: "Apellido materno"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(60),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "apellidoMaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "M",
            "F"
        ],
        example: "M",
        description: "Sexo biológico (M o F)"
    }),
    (0, _classvalidator.IsIn)([
        "M",
        "F"
    ], {
        message: "El sexo debe ser 'M' o 'F'."
    }),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "sexo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2005-04-12",
        description: "Fecha de nacimiento (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de nacimiento debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "fechaNacimiento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Av. Las Flores 123",
        description: "Dirección de residencia"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "direccion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Los Olivos",
        description: "Distrito de residencia"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "distrito", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "014567890",
        description: "Teléfono fijo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "telefono", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "987654321",
        description: "Número de celular"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "celular", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "lquispe@gmail.com",
        description: "Correo electrónico único"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEmail)({}, {
        message: "Ingrese un correo válido."
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "correo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "https://ejemplo.com/foto.jpg",
        description: "URL de la foto de perfil"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], CreatePersonaDto.prototype, "fotoUrl", void 0);

//# sourceMappingURL=create-persona.dto.js.map