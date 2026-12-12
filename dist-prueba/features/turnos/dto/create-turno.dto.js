"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateTurnoDto", {
    enumerable: true,
    get: function() {
        return CreateTurnoDto;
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
let CreateTurnoDto = class CreateTurnoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de persona a la que aplica",
        enum: _constants.PERSONA_TYPES_TURNO
    }),
    (0, _classtransformer.Transform)(({ value, obj })=>{
        if (typeof value === "string") return value;
        if (typeof obj?.tipoPersona === "string") return obj.tipoPersona;
        return "";
    }),
    (0, _classvalidator.IsIn)(_constants.PERSONA_TYPES_TURNO, {
        message: "El turno debe aplicar a estudiantes, docentes o administrativos."
    }),
    _ts_metadata("design:type", typeof _constants.PersonaTypeTurno === "undefined" ? Object : _constants.PersonaTypeTurno)
], CreateTurnoDto.prototype, "aplicaA", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Alias de aplicaA",
        enum: _constants.PERSONA_TYPES_TURNO
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", typeof _constants.PersonaTypeTurno === "undefined" ? Object : _constants.PersonaTypeTurno)
], CreateTurnoDto.prototype, "tipoPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora oficial de entrada (HH:mm o HH:mm:ss)",
        example: "07:45"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "La hora de entrada es obligatoria."
    }),
    _ts_metadata("design:type", String)
], CreateTurnoDto.prototype, "horaEntrada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora oficial de salida (HH:mm o HH:mm:ss)",
        example: "13:15"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "La hora de salida es obligatoria."
    }),
    _ts_metadata("design:type", String)
], CreateTurnoDto.prototype, "horaSalida", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Inicio de ventana de entrada",
        example: "06:30"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El inicio de la ventana de entrada es obligatorio."
    }),
    _ts_metadata("design:type", String)
], CreateTurnoDto.prototype, "ventanaEntradaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fin de ventana de entrada",
        example: "09:30"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El fin de la ventana de entrada es obligatorio."
    }),
    _ts_metadata("design:type", String)
], CreateTurnoDto.prototype, "ventanaEntradaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Inicio de ventana de salida",
        example: "12:30"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El inicio de la ventana de salida es obligatorio."
    }),
    _ts_metadata("design:type", String)
], CreateTurnoDto.prototype, "ventanaSalidaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fin de ventana de salida",
        example: "15:00"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El fin de la ventana de salida es obligatorio."
    }),
    _ts_metadata("design:type", String)
], CreateTurnoDto.prototype, "ventanaSalidaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tolerancia en minutos (0 a 60)",
        example: 10
    }),
    (0, _classtransformer.Transform)(({ value, obj })=>{
        if (value !== undefined && value !== null && value !== "") return Number(value);
        if (obj?.toleranciaMinutos !== undefined && obj.toleranciaMinutos !== null && obj.toleranciaMinutos !== "") {
            return Number(obj.toleranciaMinutos);
        }
        return 0;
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
], CreateTurnoDto.prototype, "toleranciaMin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Alias de toleranciaMin"
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], CreateTurnoDto.prototype, "toleranciaMinutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Días laborables separados por coma (1=Lunes a 7=Domingo)",
        example: "1,2,3,4,5"
    }),
    (0, _classtransformer.Transform)(({ value })=>{
        if (Array.isArray(value)) return value.join(",");
        return typeof value === "string" ? value : "";
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Seleccione al menos un día laborable."
    }),
    _ts_metadata("design:type", String)
], CreateTurnoDto.prototype, "diasLaborables", void 0);

//# sourceMappingURL=create-turno.dto.js.map