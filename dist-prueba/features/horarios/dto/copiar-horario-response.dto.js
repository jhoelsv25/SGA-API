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
    get ConflictoHorarioCopiaDto () {
        return ConflictoHorarioCopiaDto;
    },
    get CopiarHorarioResponseDto () {
        return CopiarHorarioResponseDto;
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
let ConflictoHorarioCopiaDto = class ConflictoHorarioCopiaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Día escolar del conflicto detectado (1 a 5)",
        example: 1
    }),
    _ts_metadata("design:type", Number)
], ConflictoHorarioCopiaDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de inicio del bloque en formato HH:mm",
        example: "08:00"
    }),
    _ts_metadata("design:type", String)
], ConflictoHorarioCopiaDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de fin del bloque en formato HH:mm",
        example: "08:40"
    }),
    _ts_metadata("design:type", String)
], ConflictoHorarioCopiaDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del curso asignado al bloque",
        example: "Comunicación"
    }),
    _ts_metadata("design:type", String)
], ConflictoHorarioCopiaDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Detalle descriptivo del cruce del docente",
        example: "El docente Docente B ya dicta en 5.° C el lunes de 08:00 a 08:40."
    }),
    _ts_metadata("design:type", String)
], ConflictoHorarioCopiaDto.prototype, "mensaje", void 0);
let CopiarHorarioResponseDto = class CopiarHorarioResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cantidad total de bloques creados en la sección de destino",
        example: 35
    }),
    _ts_metadata("design:type", Number)
], CopiarHorarioResponseDto.prototype, "bloquesCreados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Listado de conflictos por cruce detectados al replicar el horario",
        type: [
            ConflictoHorarioCopiaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], CopiarHorarioResponseDto.prototype, "conflictos", void 0);

//# sourceMappingURL=copiar-horario-response.dto.js.map