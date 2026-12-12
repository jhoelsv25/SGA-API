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
    get CreateUserDto () {
        return CreateUserDto;
    },
    get NuevaPersonaDto () {
        return NuevaPersonaDto;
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
const TIPOS_DOCUMENTO = [
    "dni",
    "carne_extranjeria",
    "pasaporte",
    "partida_nacimiento"
];
let NuevaPersonaDto = class NuevaPersonaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: TIPOS_DOCUMENTO,
        example: "dni"
    }),
    (0, _classvalidator.IsIn)(TIPOS_DOCUMENTO, {
        message: "El tipo de documento no es válido"
    }),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "48123456"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El número de documento es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Juan"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Los nombres son obligatorios"
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "nombres", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Pérez"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El apellido paterno es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(60),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "apellidoPaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Gómez"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(60),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "apellidoMaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "M",
            "F"
        ],
        example: "M"
    }),
    (0, _classvalidator.IsIn)([
        "M",
        "F"
    ], {
        message: "El sexo debe ser M o F"
    }),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "sexo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "juan@example.com"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEmail)({}, {
        message: "El correo no es válido"
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "correo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "987654321"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], NuevaPersonaDto.prototype, "celular", void 0);
let CreateUserDto = class CreateUserDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de una persona ya registrada en el padrón",
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID de la persona debe ser un UUID válido"
    }),
    _ts_metadata("design:type", String)
], CreateUserDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Datos de una persona nueva (si el documento ya existe, se reutiliza)",
        type: NuevaPersonaDto
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.ValidateNested)(),
    (0, _classtransformer.Type)(()=>NuevaPersonaDto),
    _ts_metadata("design:type", typeof NuevaPersonaDto === "undefined" ? Object : NuevaPersonaDto)
], CreateUserDto.prototype, "persona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cargo de la persona (Docente de aula, Director(a), Estudiante…). No da accesos",
        example: "c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "Seleccione un cargo válido."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El cargo es obligatorio"
    }),
    _ts_metadata("design:type", String)
], CreateUserDto.prototype, "cargoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Roles de la cuenta; el primero es el principal. Si no se indican, se asignan los roles sugeridos del cargo",
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMinSize)(1, {
        message: "Indique al menos un rol."
    }),
    (0, _classvalidator.ArrayUnique)({
        message: "No repita roles."
    }),
    (0, _classvalidator.IsUUID)("4", {
        each: true,
        message: "El ID del rol debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Array)
], CreateUserDto.prototype, "rolIds", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre de usuario único (por defecto, el número de documento)",
        example: "48123456",
        minLength: 3,
        maxLength: 50
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El nombre de usuario debe ser texto"
    }),
    (0, _classvalidator.MinLength)(3, {
        message: "El nombre de usuario debe tener al menos 3 caracteres"
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El nombre de usuario no puede exceder 50 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateUserDto.prototype, "nombreUsuario", void 0);

//# sourceMappingURL=create-user.dto.js.map