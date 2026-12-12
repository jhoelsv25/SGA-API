"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateBloqueHorarioDto", {
    enumerable: true,
    get: function() {
        return UpdateBloqueHorarioDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _createbloquehorariodto = require("./create-bloque-horario.dto");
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
let UpdateBloqueHorarioDto = class UpdateBloqueHorarioDto extends (0, _swagger.PartialType)(_createbloquehorariodto.CreateBloqueHorarioDto) {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del curso asignado a la sección",
        example: "123e4567-e89b-12d3-a456-426614174000",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], UpdateBloqueHorarioDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Día de la semana (1 a 5)",
        example: 1
    }),
    _ts_metadata("design:type", Number)
], UpdateBloqueHorarioDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Hora de inicio en formato HH:mm",
        example: "08:30"
    }),
    _ts_metadata("design:type", String)
], UpdateBloqueHorarioDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Hora de fin en formato HH:mm",
        example: "09:15"
    }),
    _ts_metadata("design:type", String)
], UpdateBloqueHorarioDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Tipo de bloque",
        enum: [
            "clase",
            "receso"
        ],
        example: "clase"
    }),
    _ts_metadata("design:type", String)
], UpdateBloqueHorarioDto.prototype, "tipoBloque", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Aula o ambiente físico asignado al bloque",
        example: "Pab. B – 201",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], UpdateBloqueHorarioDto.prototype, "aula", void 0);

//# sourceMappingURL=update-bloque-horario.dto.js.map