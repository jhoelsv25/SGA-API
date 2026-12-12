"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BloqueDocenteResponseDto", {
    enumerable: true,
    get: function() {
        return BloqueDocenteResponseDto;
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
let BloqueDocenteResponseDto = class BloqueDocenteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID único del bloque de horario",
        example: "123e4567-e89b-12d3-a456-426614174000"
    }),
    _ts_metadata("design:type", String)
], BloqueDocenteResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Día escolar de la semana (1 = Lunes, ..., 5 = Viernes)",
        example: 1
    }),
    _ts_metadata("design:type", Number)
], BloqueDocenteResponseDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de inicio del bloque en formato HH:mm",
        example: "07:45"
    }),
    _ts_metadata("design:type", String)
], BloqueDocenteResponseDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de fin del bloque en formato HH:mm",
        example: "08:30"
    }),
    _ts_metadata("design:type", String)
], BloqueDocenteResponseDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre del curso dictado (null para receso)",
        example: "Matemática",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueDocenteResponseDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Color hexadecimal asociado al curso (null para receso)",
        example: "#2563EB",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueDocenteResponseDto.prototype, "colorHex", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de la sección escolar",
        example: "A"
    }),
    _ts_metadata("design:type", String)
], BloqueDocenteResponseDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número del grado escolar",
        example: 5
    }),
    _ts_metadata("design:type", Number)
], BloqueDocenteResponseDto.prototype, "gradoNumero", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Aula o ambiente donde se dicta la clase",
        example: "Pab. B – 201",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueDocenteResponseDto.prototype, "aula", void 0);

//# sourceMappingURL=bloque-docente-response.dto.js.map