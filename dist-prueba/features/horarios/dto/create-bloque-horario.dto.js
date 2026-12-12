"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateBloqueHorarioDto", {
    enumerable: true,
    get: function() {
        return CreateBloqueHorarioDto;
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
let CreateBloqueHorarioDto = class CreateBloqueHorarioDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del curso asignado a la sección (obligatorio para tipo 'clase')",
        example: "123e4567-e89b-12d3-a456-426614174000",
        nullable: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "cursoSeccionId debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Object)
], CreateBloqueHorarioDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Día de la semana (1 = Lunes, ..., 5 = Viernes)",
        example: 1,
        minimum: 1,
        maximum: 5
    }),
    (0, _classvalidator.IsInt)({
        message: "diaSemana debe ser un número entero"
    }),
    (0, _classvalidator.Min)(1, {
        message: "diaSemana debe ser mínimo 1 (lunes)"
    }),
    (0, _classvalidator.Max)(5, {
        message: "diaSemana debe ser máximo 5 (viernes)"
    }),
    _ts_metadata("design:type", Number)
], CreateBloqueHorarioDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de inicio en formato HH:mm (24 horas)",
        example: "07:45"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "horaInicio debe tener formato HH:mm (24 horas)"
    }),
    _ts_metadata("design:type", String)
], CreateBloqueHorarioDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de fin en formato HH:mm (24 horas)",
        example: "08:30"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "horaFin debe tener formato HH:mm (24 horas)"
    }),
    _ts_metadata("design:type", String)
], CreateBloqueHorarioDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de bloque",
        enum: [
            "clase",
            "receso"
        ],
        example: "clase"
    }),
    (0, _classvalidator.IsIn)([
        "clase",
        "receso"
    ], {
        message: "tipoBloque debe ser 'clase' o 'receso'"
    }),
    _ts_metadata("design:type", String)
], CreateBloqueHorarioDto.prototype, "tipoBloque", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Aula o ambiente físico asignado al bloque",
        example: "Pab. B – 201",
        nullable: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(50, {
        message: "El aula no puede exceder los 50 caracteres"
    }),
    _ts_metadata("design:type", Object)
], CreateBloqueHorarioDto.prototype, "aula", void 0);

//# sourceMappingURL=create-bloque-horario.dto.js.map