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
    get BloquePropuestaDto () {
        return BloquePropuestaDto;
    },
    get GrillaPropuestaResponseDto () {
        return GrillaPropuestaResponseDto;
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
let BloquePropuestaDto = class BloquePropuestaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Día escolar de la semana (1 = lunes a 5 = viernes)",
        example: 1
    }),
    _ts_metadata("design:type", Number)
], BloquePropuestaDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de inicio en formato HH:mm",
        example: "08:00"
    }),
    _ts_metadata("design:type", String)
], BloquePropuestaDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de fin en formato HH:mm",
        example: "08:40"
    }),
    _ts_metadata("design:type", String)
], BloquePropuestaDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de bloque propuesto",
        enum: [
            "clase",
            "receso"
        ],
        example: "clase"
    }),
    _ts_metadata("design:type", String)
], BloquePropuestaDto.prototype, "tipoBloque", void 0);
let GrillaPropuestaResponseDto = class GrillaPropuestaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora de entrada aplicada para la grilla",
        example: "08:00"
    }),
    _ts_metadata("design:type", String)
], GrillaPropuestaResponseDto.prototype, "horaEntrada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Colección de bloques propuestos de lunes a viernes",
        type: [
            BloquePropuestaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], GrillaPropuestaResponseDto.prototype, "bloques", void 0);

//# sourceMappingURL=grilla-propuesta-response.dto.js.map