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
    get FichasPersonaDto () {
        return FichasPersonaDto;
    },
    get PaginatedPersonasResponseDto () {
        return PaginatedPersonasResponseDto;
    },
    get PersonaResponseDto () {
        return PersonaResponseDto;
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
let FichasPersonaDto = class FichasPersonaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false,
        description: "Tiene ficha de docente activa"
    }),
    _ts_metadata("design:type", Boolean)
], FichasPersonaDto.prototype, "esDocente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false,
        description: "Tiene ficha de estudiante activa"
    }),
    _ts_metadata("design:type", Boolean)
], FichasPersonaDto.prototype, "esEstudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "ID de la ficha de docente, si tiene"
    }),
    _ts_metadata("design:type", Object)
], FichasPersonaDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "ID de la ficha de estudiante, si tiene"
    }),
    _ts_metadata("design:type", Object)
], FichasPersonaDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "activo",
        nullable: true,
        description: "Estado de la ficha de docente (activo, licencia, cesado) o null si no tiene"
    }),
    _ts_metadata("design:type", Object)
], FichasPersonaDto.prototype, "estadoDocente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null,
        nullable: true,
        description: "Estado de la ficha de estudiante (activo, retirado, trasladado, egresado) o null si no tiene"
    }),
    _ts_metadata("design:type", Object)
], FichasPersonaDto.prototype, "estadoEstudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false,
        description: "Tiene ficha de apoderado activa"
    }),
    _ts_metadata("design:type", Boolean)
], FichasPersonaDto.prototype, "esApoderado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false,
        description: "Tiene cuenta de usuario en el sistema"
    }),
    _ts_metadata("design:type", Boolean)
], FichasPersonaDto.prototype, "tieneUsuario", void 0);
let PersonaResponseDto = class PersonaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "dni"
    }),
    _ts_metadata("design:type", typeof TipoDocumento === "undefined" ? Object : TipoDocumento)
], PersonaResponseDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "71234567"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Luis"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "nombres", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Quispe"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "apellidoPaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Mamani"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "apellidoMaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Quispe Mamani, Luis"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "M"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "sexo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2005-04-12"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "fechaNacimiento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Av. Las Flores 123"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "direccion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Los Olivos"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "distrito", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "014567890"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "telefono", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "987654321"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "celular", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "lquispe@gmail.com"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "correo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "https://ejemplo.com/foto.jpg"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "fotoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true,
        description: "True si la persona no tiene fichas (docente, estudiante, apoderado) ni cuenta de usuario asociada"
    }),
    _ts_metadata("design:type", Boolean)
], PersonaResponseDto.prototype, "esProvisional", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: FichasPersonaDto
    }),
    _ts_metadata("design:type", typeof FichasPersonaDto === "undefined" ? Object : FichasPersonaDto)
], PersonaResponseDto.prototype, "fichas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Docente de aula",
        description: "Nombre del cargo vigente asignado a la persona, si tiene"
    }),
    _ts_metadata("design:type", Object)
], PersonaResponseDto.prototype, "cargoVigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-09T10:00:00Z"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-09T10:00:00Z"
    }),
    _ts_metadata("design:type", String)
], PersonaResponseDto.prototype, "actualizadoEn", void 0);
let PaginatedPersonasResponseDto = class PaginatedPersonasResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PersonaResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedPersonasResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para solicitar la siguiente página",
        example: "eyJhcGVsbGlkb1BhdGVybm8iOiJRdWlzcGUiLCJpZCI6IjEyMyJ9"
    }),
    _ts_metadata("design:type", Object)
], PaginatedPersonasResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false,
        description: "Indica si existen más registros tras este cursor"
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedPersonasResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 10,
        description: "Cantidad de elementos solicitados por página"
    }),
    _ts_metadata("design:type", Number)
], PaginatedPersonasResponseDto.prototype, "limit", void 0);

//# sourceMappingURL=persona-response.dto.js.map