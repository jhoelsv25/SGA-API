"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateTurnoDto", {
    enumerable: true,
    get: function() {
        return UpdateTurnoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
let UpdateTurnoDto = class UpdateTurnoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Hora oficial de entrada (HH:mm o HH:mm:ss)",
        example: "07:45"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateTurnoDto.prototype, "horaEntrada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Hora oficial de salida (HH:mm o HH:mm:ss)",
        example: "13:15"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateTurnoDto.prototype, "horaSalida", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Inicio de ventana de entrada",
        example: "06:30"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateTurnoDto.prototype, "ventanaEntradaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fin de ventana de entrada",
        example: "09:30"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateTurnoDto.prototype, "ventanaEntradaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Inicio de ventana de salida",
        example: "12:30"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateTurnoDto.prototype, "ventanaSalidaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fin de ventana de salida",
        example: "15:00"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateTurnoDto.prototype, "ventanaSalidaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Tolerancia en minutos (0 a 60)",
        example: 10
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value, obj })=>{
        if (value !== undefined && value !== null && value !== "") return Number(value);
        if (obj?.toleranciaMinutos !== undefined && obj.toleranciaMinutos !== null && obj.toleranciaMinutos !== "") {
            return Number(obj.toleranciaMinutos);
        }
        return undefined;
    }),
    (0, _classvalidator.IsInt)({
        message: "La tolerancia debe ser un número entero."
    }),
    (0, _classvalidator.Min)(_constants.MIN_TOLERANCIA_MIN, {
        message: "La tolerancia debe estar entre 0 y 60 minutos."
    }),
    (0, _classvalidator.Max)(_constants.MAX_TOLERANCIA_MIN, {
        message: "La tolerancia debe estar entre 0 y 60 minutos."
    }),
    _ts_metadata("design:type", Number)
], UpdateTurnoDto.prototype, "toleranciaMin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Alias de toleranciaMin"
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], UpdateTurnoDto.prototype, "toleranciaMinutos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Días laborables separados por coma (1=Lunes a 7=Domingo)",
        example: "1,2,3,4,5"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>{
        if (value === undefined || value === null) return undefined;
        if (Array.isArray(value)) return value.join(",");
        return typeof value === "string" ? value : undefined;
    }),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateTurnoDto.prototype, "diasLaborables", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si el turno está activo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateTurnoDto.prototype, "activo", void 0);

//# sourceMappingURL=update-turno.dto.js.map