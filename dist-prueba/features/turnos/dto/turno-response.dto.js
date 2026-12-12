"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TurnoResponseDto", {
    enumerable: true,
    get: function() {
        return TurnoResponseDto;
    }
});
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
let TurnoResponseDto = class TurnoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del turno (UUID)"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de persona a la que aplica",
        enum: _constants.PERSONA_TYPES_TURNO
    }),
    _ts_metadata("design:type", typeof _constants.PersonaTypeTurno === "undefined" ? Object : _constants.PersonaTypeTurno)
], TurnoResponseDto.prototype, "aplicaA", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Alias para tipo de persona",
        enum: _constants.PERSONA_TYPES_TURNO,
        required: false
    }),
    _ts_metadata("design:type", typeof _constants.PersonaTypeTurno === "undefined" ? Object : _constants.PersonaTypeTurno)
], TurnoResponseDto.prototype, "tipoPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora oficial de entrada",
        example: "07:45:00"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "horaEntrada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora oficial de salida",
        example: "13:15:00"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "horaSalida", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Inicio de ventana de entrada",
        example: "06:30:00"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "ventanaEntradaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fin de ventana de entrada",
        example: "09:30:00"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "ventanaEntradaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Inicio de ventana de salida",
        example: "12:30:00"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "ventanaSalidaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fin de ventana de salida",
        example: "15:00:00"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "ventanaSalidaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tolerancia en minutos",
        example: 10
    }),
    _ts_metadata("design:type", Number)
], TurnoResponseDto.prototype, "toleranciaMin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Alias para tolerancia en minutos",
        example: 10,
        required: false
    }),
    _ts_metadata("design:type", Number)
], TurnoResponseDto.prototype, "toleranciaMinutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Días laborables (ej: 1,2,3,4,5)",
        example: "1,2,3,4,5"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "diasLaborables", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si el turno está activo"
    }),
    _ts_metadata("design:type", Boolean)
], TurnoResponseDto.prototype, "activo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación ISO-8601"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última actualización ISO-8601"
    }),
    _ts_metadata("design:type", String)
], TurnoResponseDto.prototype, "actualizadoEn", void 0);

//# sourceMappingURL=turno-response.dto.js.map