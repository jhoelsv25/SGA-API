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
    get BloqueHorarioPropuestoIaDto () {
        return BloqueHorarioPropuestoIaDto;
    },
    get ProponerHorarioIaDto () {
        return ProponerHorarioIaDto;
    },
    get PropuestaHorarioIaResponseDto () {
        return PropuestaHorarioIaResponseDto;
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
let ProponerHorarioIaDto = class ProponerHorarioIaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "07:45",
        description: "Hora de entrada en formato HH:mm. Si se omite, usa la configurada."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(_constants.REGEX_HORA_HH_MM, {
        message: _constants.MENSAJES_HORARIOS.FORMATO_HORA_INVALIDO
    }),
    _ts_metadata("design:type", String)
], ProponerHorarioIaDto.prototype, "horaEntrada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Priorizar Matemática y Comunicación temprano; evitar bloques triples.",
        maxLength: 500,
        description: "Preferencias pedagógicas en lenguaje natural para guiar a la IA."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], ProponerHorarioIaDto.prototype, "preferencias", void 0);
let BloqueHorarioPropuestoIaDto = class BloqueHorarioPropuestoIaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], BloqueHorarioPropuestoIaDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "07:45"
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioPropuestoIaDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "08:30"
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioPropuestoIaDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "clase",
            "receso"
        ]
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioPropuestoIaDto.prototype, "tipoBloque", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioPropuestoIaDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioPropuestoIaDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioPropuestoIaDto.prototype, "docenteId", void 0);
let PropuestaHorarioIaResponseDto = class PropuestaHorarioIaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "07:45"
    }),
    _ts_metadata("design:type", String)
], PropuestaHorarioIaResponseDto.prototype, "horaEntrada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            BloqueHorarioPropuestoIaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PropuestaHorarioIaResponseDto.prototype, "bloques", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si la propuesta usó IA o solo algoritmo determinista."
    }),
    _ts_metadata("design:type", Boolean)
], PropuestaHorarioIaResponseDto.prototype, "usandoIa", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    _ts_metadata("design:type", Array)
], PropuestaHorarioIaResponseDto.prototype, "advertencias", void 0);

//# sourceMappingURL=proponer-horario-ia.dto.js.map