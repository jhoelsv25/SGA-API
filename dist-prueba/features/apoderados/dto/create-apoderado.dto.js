"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateApoderadoDto", {
    enumerable: true,
    get: function() {
        return CreateApoderadoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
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
let CreateApoderadoDto = class CreateApoderadoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID de persona existente en el padrón para vincular la ficha",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], CreateApoderadoDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Datos de la nueva persona si no existía en el padrón",
        type: _createpersonadto.CreatePersonaDto
    }),
    (0, _classvalidator.ValidateIf)((o)=>!o.personaId),
    (0, _classvalidator.ValidateNested)(),
    (0, _classtransformer.Type)(()=>_createpersonadto.CreatePersonaDto),
    _ts_metadata("design:type", typeof _createpersonadto.CreatePersonaDto === "undefined" ? Object : _createpersonadto.CreatePersonaDto)
], CreateApoderadoDto.prototype, "nuevaPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ocupación o profesión del apoderado",
        example: "Ingeniero Civil"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreateApoderadoDto.prototype, "ocupacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Empresa o centro de trabajo del apoderado",
        example: "Constructora del Sur S.A.C."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], CreateApoderadoDto.prototype, "centroLaboral", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Teléfono fijo o anexo del centro laboral",
        example: "014567890"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], CreateApoderadoDto.prototype, "telefonoLaboral", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Grado de instrucción alcanzado",
        example: "universitaria"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El grado de instrucción no es válido."
    }),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof GradoInstruccion === "undefined" ? Object : GradoInstruccion)
], CreateApoderadoDto.prototype, "gradoInstruccion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de estudiante al que se vinculará de inmediato (si aplica)",
        example: "550e8400-e29b-41d4-a716-446655440001"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], CreateApoderadoDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Parentesco con el estudiante si se envía estudianteId",
        example: "padre"
    }),
    (0, _classvalidator.ValidateIf)((o)=>Boolean(o.estudianteId)),
    (0, _classvalidator.IsNotEmpty)({
        message: "El parentesco es obligatorio si se indica un estudiante."
    }),
    (0, _classvalidator.IsString)({
        message: "Parentesco no válido."
    }),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof Parentesco === "undefined" ? Object : Parentesco)
], CreateApoderadoDto.prototype, "parentesco", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si es el apoderado principal del estudiante",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateApoderadoDto.prototype, "esPrincipal", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si el apoderado reside con el estudiante",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateApoderadoDto.prototype, "viveConEstudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si está autorizado para recoger al estudiante",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateApoderadoDto.prototype, "autorizadoRecoger", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si es contacto de emergencia preferente",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateApoderadoDto.prototype, "contactoEmergencia", void 0);

//# sourceMappingURL=create-apoderado.dto.js.map