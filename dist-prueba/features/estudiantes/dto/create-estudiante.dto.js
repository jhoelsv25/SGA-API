"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateEstudianteDto", {
    enumerable: true,
    get: function() {
        return CreateEstudianteDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
const _bajafichadto = require("../../personas/dto/baja-ficha.dto");
const _createpersonadto = require("../../personas/dto/create-persona.dto");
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
let CreateEstudianteDto = class CreateEstudianteDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID de persona existente en el padrón para vincular la ficha",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Datos de la nueva persona si no existía en el padrón",
        type: _createpersonadto.CreatePersonaDto
    }),
    (0, _classvalidator.ValidateIf)((o)=>!o.personaId),
    (0, _classvalidator.ValidateNested)(),
    (0, _classtransformer.Type)(()=>_createpersonadto.CreatePersonaDto),
    _ts_metadata("design:type", typeof _createpersonadto.CreatePersonaDto === "undefined" ? Object : _createpersonadto.CreatePersonaDto)
], CreateEstudianteDto.prototype, "nuevaPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Si la persona tiene la otra ficha académica vigente, datos para darla de baja antes de crear esta.",
        type: _bajafichadto.DarBajaFichaActualDto
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.ValidateNested)(),
    (0, _classtransformer.Type)(()=>_bajafichadto.DarBajaFichaActualDto),
    _ts_metadata("design:type", typeof _bajafichadto.DarBajaFichaActualDto === "undefined" ? Object : _bajafichadto.DarBajaFichaActualDto)
], CreateEstudianteDto.prototype, "darBajaFichaActual", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código SIAGIE único de identificación del estudiante",
        example: "20261234567890"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El código SIAGIE del estudiante es obligatorio."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de ingreso a la institución escolar (YYYY-MM-DD)",
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La fecha de ingreso es obligatoria."
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de ingreso debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "fechaIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Lengua materna del estudiante",
        example: "Castellano"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "lenguaMaterna", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Religión profesada por el estudiante",
        example: "Católica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "religion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si el estudiante posee alguna discapacidad certificada",
        default: false,
        example: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateEstudianteDto.prototype, "tieneDiscapacidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Detalle de la discapacidad (solo si tieneDiscapacidad es verdadero)",
        example: "Discapacidad auditiva moderada"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "detalleDiscapacidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Grupo y factor sanguíneo (ej. O+, A+, etc.)",
        example: "O+"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(5),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "grupoSanguineo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Alergias conocidas a medicamentos o alimentos",
        example: "Penicilina"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "alergias", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Condiciones médicas relevantes para emergencias",
        example: "Asma leve controlada"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "condicionesMedicas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Seguro de salud vigente (SIS, EsSalud, Particular)",
        example: "SIS"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "seguroSalud", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Estado inicial de la ficha del estudiante (por defecto activo; útil para carga histórica)",
        enum: [
            "activo",
            "retirado",
            "trasladado",
            "egresado"
        ],
        default: "activo",
        example: "activo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        "activo",
        "retirado",
        "trasladado",
        "egresado"
    ], {
        message: "El estado debe ser activo, retirado, trasladado o egresado."
    }),
    _ts_metadata("design:type", String)
], CreateEstudianteDto.prototype, "estado", void 0);

//# sourceMappingURL=create-estudiante.dto.js.map