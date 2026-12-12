"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CrearMatriculaDto", {
    enumerable: true,
    get: function() {
        return CrearMatriculaDto;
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
let CrearMatriculaDto = class CrearMatriculaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del estudiante a matricular",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de estudiante inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El estudiante es obligatorio"
    }),
    _ts_metadata("design:type", String)
], CrearMatriculaDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del año académico",
        example: "b3f07a41-3829-4505-89f5-7e23114d5e90"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de año académico inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El año académico es obligatorio"
    }),
    _ts_metadata("design:type", String)
], CrearMatriculaDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección destino",
        example: "c2d3e4f5-a6b7-8c9d-0e1f-2a3b4c5d6e7f"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección es obligatoria"
    }),
    _ts_metadata("design:type", String)
], CrearMatriculaDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de matrícula",
        enum: Object.values(_constants.MATRICULA_TIPOS),
        example: "nuevo"
    }),
    (0, _classvalidator.IsIn)(Object.values(_constants.MATRICULA_TIPOS), {
        message: "El tipo debe ser 'nuevo', 'continuador' o 'traslado'"
    }),
    _ts_metadata("design:type", typeof _constants.MatriculaTipo === "undefined" ? Object : _constants.MatriculaTipo)
], CrearMatriculaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si repite el grado",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearMatriculaDto.prototype, "esRepitente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Colegio de procedencia (obligatorio si el tipo es traslado)",
        example: "I.E. Los Próceres"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150, {
        message: "El colegio de procedencia no puede exceder 150 caracteres"
    }),
    _ts_metadata("design:type", String)
], CrearMatriculaDto.prototype, "colegioProcedencia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de matrícula (YYYY-MM-DD)",
        example: "2027-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "Formato de fecha inválido (debe ser YYYY-MM-DD)"
    }),
    _ts_metadata("design:type", String)
], CrearMatriculaDto.prototype, "fechaMatricula", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Observaciones de la matrícula",
        example: "Documentación completa"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500, {
        message: "Las observaciones no pueden exceder 500 caracteres"
    }),
    _ts_metadata("design:type", String)
], CrearMatriculaDto.prototype, "observaciones", void 0);

//# sourceMappingURL=crear-matricula.dto.js.map