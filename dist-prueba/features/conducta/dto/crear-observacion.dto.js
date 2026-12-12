"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CrearObservacionDto", {
    enumerable: true,
    get: function() {
        return CrearObservacionDto;
    }
});
const _classvalidator = require("class-validator");
const _swagger = require("@nestjs/swagger");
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
let CrearObservacionDto = class CrearObservacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la matrícula vigente del estudiante",
        example: "a0000000-0000-0000-0000-000000000001"
    }),
    (0, _classvalidator.IsUUID)("4"),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CrearObservacionDto.prototype, "matriculaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de la observación (formato YYYY-MM-DD)",
        example: "2026-05-15"
    }),
    (0, _classvalidator.IsDateString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CrearObservacionDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de observación: 'academica' | 'conductual' | 'socioemocional' | 'salud' | 'familiar'",
        example: "familiar"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", typeof _constants.TipoObservacion === "undefined" ? Object : _constants.TipoObservacion)
], CrearObservacionDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Descripción de la observación tutorial o psicopedagógica",
        example: "El estudiante manifiesta preocupación por situación económica familiar."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CrearObservacionDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Acciones o seguimiento acordado",
        example: "Entrevista programada con el apoderado."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], CrearObservacionDto.prototype, "seguimiento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Entidad o área a la que se deriva (ej. psicología, DEMUNA, centro de salud)",
        example: "psicología"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CrearObservacionDto.prototype, "derivadoA", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si la observación es confidencial (restringida a autor, tutor, apoderados, director y estudiante)",
        default: false,
        example: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearObservacionDto.prototype, "esConfidencial", void 0);

//# sourceMappingURL=crear-observacion.dto.js.map