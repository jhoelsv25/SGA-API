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
    get CarneDatosDto () {
        return CarneDatosDto;
    },
    get CarneInstitucionDto () {
        return CarneInstitucionDto;
    },
    get CredencialResponseDto () {
        return CredencialResponseDto;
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
let CredencialResponseDto = class CredencialResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la credencial",
        example: "b1febc99-9c0b-4ef8-bb6d-6bb9bd380a22"
    }),
    _ts_metadata("design:type", String)
], CredencialResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la persona",
        example: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
    }),
    _ts_metadata("design:type", String)
], CredencialResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código de marcación",
        example: "CR-45678912"
    }),
    _ts_metadata("design:type", String)
], CredencialResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si la credencial está activa",
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], CredencialResponseDto.prototype, "activa", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de emisión",
        example: "2026-10-09T16:00:00Z"
    }),
    _ts_metadata("design:type", String)
], CredencialResponseDto.prototype, "emitidaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de vencimiento",
        example: null
    }),
    _ts_metadata("design:type", Object)
], CredencialResponseDto.prototype, "venceEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "PIN nuevo, solo si la persona no tenía uno (al reemitir se conserva)",
        example: "4589"
    }),
    _ts_metadata("design:type", String)
], CredencialResponseDto.prototype, "pin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje explicativo de la operación",
        example: "La credencial anterior quedó anulada y se emitió una nueva."
    }),
    _ts_metadata("design:type", String)
], CredencialResponseDto.prototype, "mensaje", void 0);
let CarneInstitucionDto = class CarneInstitucionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "I.E. De Mujeres Nuestra Señora del Carmen"
    }),
    _ts_metadata("design:type", String)
], CarneInstitucionDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "0543210"
    }),
    _ts_metadata("design:type", Object)
], CarneInstitucionDto.prototype, "codigoModular", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Lircay"
    }),
    _ts_metadata("design:type", Object)
], CarneInstitucionDto.prototype, "distrito", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Angaraes"
    }),
    _ts_metadata("design:type", Object)
], CarneInstitucionDto.prototype, "provincia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Huancavelica"
    }),
    _ts_metadata("design:type", Object)
], CarneInstitucionDto.prototype, "departamento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "UGEL Angaraes"
    }),
    _ts_metadata("design:type", Object)
], CarneInstitucionDto.prototype, "ugel", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "DRE Huancavelica"
    }),
    _ts_metadata("design:type", Object)
], CarneInstitucionDto.prototype, "dre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "/uploads/logos/logo.png"
    }),
    _ts_metadata("design:type", Object)
], CarneInstitucionDto.prototype, "logoUrl", void 0);
let CarneDatosDto = class CarneDatosDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la persona"
    }),
    _ts_metadata("design:type", String)
], CarneDatosDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombres y apellidos completos"
    }),
    _ts_metadata("design:type", String)
], CarneDatosDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de documento"
    }),
    _ts_metadata("design:type", String)
], CarneDatosDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número de documento"
    }),
    _ts_metadata("design:type", String)
], CarneDatosDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL de la fotografía"
    }),
    _ts_metadata("design:type", Object)
], CarneDatosDto.prototype, "fotoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de rol / carné",
        example: "Estudiante"
    }),
    _ts_metadata("design:type", String)
], CarneDatosDto.prototype, "tipoRol", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código de credencial para QR",
        example: "CR-45678912"
    }),
    _ts_metadata("design:type", String)
], CarneDatosDto.prototype, "codigoCredencial", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código institucional (SIAGIE o Docente)",
        example: "12345678901234"
    }),
    _ts_metadata("design:type", Object)
], CarneDatosDto.prototype, "codigoInstitucional", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Grado escolar actual del estudiante (si aplica)",
        example: "1.° de secundaria"
    }),
    _ts_metadata("design:type", Object)
], CarneDatosDto.prototype, "gradoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Sección actual del estudiante (si aplica)",
        example: "A"
    }),
    _ts_metadata("design:type", Object)
], CarneDatosDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de emisión",
        example: "2026-10-09"
    }),
    _ts_metadata("design:type", String)
], CarneDatosDto.prototype, "emitidaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Datos institucionales de la institución emisora",
        type: CarneInstitucionDto
    }),
    _ts_metadata("design:type", typeof CarneInstitucionDto === "undefined" ? Object : CarneInstitucionDto)
], CarneDatosDto.prototype, "institucion", void 0);

//# sourceMappingURL=credencial-response.dto.js.map