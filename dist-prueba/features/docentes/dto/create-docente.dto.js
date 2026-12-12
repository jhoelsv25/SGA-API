"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateDocenteDto", {
    enumerable: true,
    get: function() {
        return CreateDocenteDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
const _bajafichadto = require("../../personas/dto/baja-ficha.dto");
const _createpersonadto = require("../../personas/dto/create-persona.dto");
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
let CreateDocenteDto = class CreateDocenteDto {
    constructor(){
        this.jornadaHoras = 30;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID de persona existente en el padrón para vincular la ficha",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], CreateDocenteDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Datos de la nueva persona si no existía en el padrón",
        type: _createpersonadto.CreatePersonaDto
    }),
    (0, _classvalidator.ValidateIf)((o)=>!o.personaId),
    (0, _classvalidator.ValidateNested)(),
    (0, _classtransformer.Type)(()=>_createpersonadto.CreatePersonaDto),
    _ts_metadata("design:type", typeof _createpersonadto.CreatePersonaDto === "undefined" ? Object : _createpersonadto.CreatePersonaDto)
], CreateDocenteDto.prototype, "nuevaPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Si la persona tiene la otra ficha académica vigente, datos para darla de baja antes de crear esta.",
        type: _bajafichadto.DarBajaFichaActualDto
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.ValidateNested)(),
    (0, _classtransformer.Type)(()=>_bajafichadto.DarBajaFichaActualDto),
    _ts_metadata("design:type", typeof _bajafichadto.DarBajaFichaActualDto === "undefined" ? Object : _bajafichadto.DarBajaFichaActualDto)
], CreateDocenteDto.prototype, "darBajaFichaActual", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código único de identificación del docente en la institución. Si se omite, el sistema genera uno de 14 dígitos (YYYYMMDD + 6 dígitos de orden).",
        example: "20261124000001"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], CreateDocenteDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Especialidad pedagógica o materia principal",
        example: "Matemáticas y Física"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreateDocenteDto.prototype, "especialidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Título profesional universitario o pedagógico",
        example: "Licenciado en Educación Secundaria"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], CreateDocenteDto.prototype, "tituloProfesional", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Régimen o tipo de contrato laboral",
        example: "nombrado"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El tipo de contrato es obligatorio."
    }),
    (0, _classvalidator.IsString)({
        message: "El tipo de contrato no es válido."
    }),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof TipoContrato === "undefined" ? Object : TipoContrato)
], CreateDocenteDto.prototype, "tipoContrato", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Jornada laboral en horas pedagógicas semanales (20, 24, 30 o 40)",
        enum: _constants.JORNADAS_HORAS,
        default: 30,
        example: 30
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La jornada de horas es obligatoria."
    }),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.IsIn)(_constants.JORNADAS_HORAS, {
        message: "La jornada laboral debe ser de 20, 24, 30 o 40 horas."
    }),
    _ts_metadata("design:type", typeof JornadaHoras === "undefined" ? Object : JornadaHoras)
], CreateDocenteDto.prototype, "jornadaHoras", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de ingreso a la institución (YYYY-MM-DD)",
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La fecha de ingreso es obligatoria."
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de ingreso debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], CreateDocenteDto.prototype, "fechaIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del cargo docente a asignar. Si no se envía, se asigna automáticamente 'Docente de aula'.",
        example: "550e8400-e29b-41d4-a716-446655440001"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], CreateDocenteDto.prototype, "cargoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL o ruta de la imagen digitalizada de la firma del docente",
        example: "https://ejemplo.com/firmas/doc015.png"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], CreateDocenteDto.prototype, "firmaUrl", void 0);

//# sourceMappingURL=create-docente.dto.js.map