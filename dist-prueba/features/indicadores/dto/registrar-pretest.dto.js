"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RegistrarPretestDto", {
    enumerable: true,
    get: function() {
        return RegistrarPretestDto;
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
let RegistrarPretestDto = class RegistrarPretestDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.INDICADORES,
        example: "CSP",
        description: "Indicador de la tesis"
    }),
    (0, _classvalidator.IsIn)(_constants.INDICADORES, {
        message: "El indicador debe ser CSP, ISA o IGM."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El indicador es obligatorio."
    }),
    _ts_metadata("design:type", typeof Indicador === "undefined" ? Object : Indicador)
], RegistrarPretestDto.prototype, "indicador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "I Bimestre 2026",
        description: "Descripción textual del período evaluado"
    }),
    (0, _classvalidator.IsString)({
        message: "El período descrito debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El período descrito es obligatorio."
    }),
    (0, _classvalidator.MaxLength)(120, {
        message: "El período descrito no puede superar los 120 caracteres."
    }),
    _ts_metadata("design:type", String)
], RegistrarPretestDto.prototype, "periodoDescrito", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-03-01",
        description: "Fecha de inicio del pretest (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha de inicio debe ser válida (YYYY-MM-DD)."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La fecha de inicio es obligatoria."
    }),
    _ts_metadata("design:type", String)
], RegistrarPretestDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-05-08",
        description: "Fecha de fin del pretest (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha de fin debe ser válida (YYYY-MM-DD)."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La fecha de fin es obligatoria."
    }),
    _ts_metadata("design:type", String)
], RegistrarPretestDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 942,
        description: "Numerador del indicador (conteo favorable)"
    }),
    (0, _classvalidator.IsInt)({
        message: "El numerador debe ser un número entero."
    }),
    (0, _classvalidator.Min)(0, {
        message: _constants.MENSAJES_INDICADORES.NUMERADOR_NEGATIVO
    }),
    _ts_metadata("design:type", Number)
], RegistrarPretestDto.prototype, "numerador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1200,
        description: "Denominador del indicador (total programado)"
    }),
    (0, _classvalidator.IsInt)({
        message: "El denominador debe ser un número entero."
    }),
    (0, _classvalidator.Min)(1, {
        message: _constants.MENSAJES_INDICADORES.DENOMINADOR_CERO
    }),
    _ts_metadata("design:type", Number)
], RegistrarPretestDto.prototype, "denominador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Hojas físicas de firma de la subdirección",
        description: "Fuente física o documental obligatoria de donde se obtuvo la información histórica"
    }),
    (0, _classvalidator.IsString)({
        message: "La fuente debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_INDICADORES.PRETEST_SIN_FUENTE
    }),
    (0, _classvalidator.MaxLength)(500, {
        message: "La fuente no puede superar los 500 caracteres."
    }),
    _ts_metadata("design:type", String)
], RegistrarPretestDto.prototype, "fuente", void 0);

//# sourceMappingURL=registrar-pretest.dto.js.map