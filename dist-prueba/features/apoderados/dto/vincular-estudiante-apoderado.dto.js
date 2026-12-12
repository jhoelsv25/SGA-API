"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "VincularEstudianteApoderadoDto", {
    enumerable: true,
    get: function() {
        return VincularEstudianteApoderadoDto;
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
let VincularEstudianteApoderadoDto = class VincularEstudianteApoderadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del estudiante",
        example: "550e8400-e29b-41d4-a716-446655440001"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El ID del estudiante es obligatorio."
    }),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], VincularEstudianteApoderadoDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del apoderado",
        example: "550e8400-e29b-41d4-a716-446655440002"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El ID del apoderado es obligatorio."
    }),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], VincularEstudianteApoderadoDto.prototype, "apoderadoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Parentesco o vínculo familiar",
        example: "madre"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El parentesco es obligatorio."
    }),
    (0, _classvalidator.IsString)({
        message: "Parentesco no válido."
    }),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof Parentesco === "undefined" ? Object : Parentesco)
], VincularEstudianteApoderadoDto.prototype, "parentesco", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si es el apoderado principal del estudiante",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], VincularEstudianteApoderadoDto.prototype, "esPrincipal", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si el apoderado reside con el estudiante",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], VincularEstudianteApoderadoDto.prototype, "viveConEstudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si está autorizado para recoger al estudiante",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], VincularEstudianteApoderadoDto.prototype, "autorizadoRecoger", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si es contacto de emergencia",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], VincularEstudianteApoderadoDto.prototype, "contactoEmergencia", void 0);

//# sourceMappingURL=vincular-estudiante-apoderado.dto.js.map