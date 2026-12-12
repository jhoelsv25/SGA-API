"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BloqueHorarioResponseDto", {
    enumerable: true,
    get: function() {
        return BloqueHorarioResponseDto;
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
let BloqueHorarioResponseDto = class BloqueHorarioResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID único del bloque de horario",
        example: "123e4567-e89b-12d3-a456-426614174000"
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID de la sección a la que pertenece el horario",
        example: "sec-5a"
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioResponseDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del curso asignado en la sección (null para receso)",
        example: "cs-mat-5a",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioResponseDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre del curso dictado (null para receso)",
        example: "Matemática",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioResponseDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Color hexadecimal asociado al curso",
        example: "#2563EB",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioResponseDto.prototype, "colorHex", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre completo del docente asignado al curso",
        example: "Luis Quispe Mamani",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioResponseDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Día escolar de la semana (1 = Lunes, ..., 5 = Viernes)",
        example: 1
    }),
    _ts_metadata("design:type", Number)
], BloqueHorarioResponseDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de inicio del bloque en formato HH:mm",
        example: "07:45"
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioResponseDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de fin del bloque en formato HH:mm",
        example: "08:30"
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioResponseDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de bloque ('clase' o 'receso')",
        enum: [
            "clase",
            "receso"
        ],
        example: "clase"
    }),
    _ts_metadata("design:type", String)
], BloqueHorarioResponseDto.prototype, "tipoBloque", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Aula o ambiente donde se dicta la clase",
        example: "Pab. B – 201",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], BloqueHorarioResponseDto.prototype, "aula", void 0);

//# sourceMappingURL=bloque-horario-response.dto.js.map