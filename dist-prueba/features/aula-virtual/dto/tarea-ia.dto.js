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
    get AsistirTareaIaDto () {
        return AsistirTareaIaDto;
    },
    get DIFICULTADES_TAREA_IA () {
        return DIFICULTADES_TAREA_IA;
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
const DIFICULTADES_TAREA_IA = [
    "basico",
    "intermedio",
    "avanzado"
];
let AsistirTareaIaDto = class AsistirTareaIaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.TIPOS_TAREA,
        example: "cuestionario"
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_TAREA, {
        message: "Seleccione un tipo de actividad válido."
    }),
    _ts_metadata("design:type", typeof TipoTarea === "undefined" ? Object : TipoTarea)
], AsistirTareaIaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Ecuaciones de primer grado con una incógnita"
    }),
    (0, _classvalidator.IsString)({
        message: "El tema es obligatorio."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el tema de la actividad."
    }),
    (0, _classvalidator.MinLength)(3, {
        message: "El tema debe tener al menos 3 caracteres."
    }),
    (0, _classvalidator.MaxLength)(200, {
        message: "El tema no puede superar los 200 caracteres."
    }),
    _ts_metadata("design:type", String)
], AsistirTareaIaDto.prototype, "tema", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Unidad 1: Ecuaciones y funciones"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], AsistirTareaIaDto.prototype, "unidadTitulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: 5,
        minimum: 1,
        maximum: 20
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)({
        message: "La cantidad de preguntas debe ser un número entero."
    }),
    (0, _classvalidator.Min)(1, {
        message: "Debe solicitar al menos 1 pregunta."
    }),
    (0, _classvalidator.Max)(20, {
        message: "Se pueden generar como máximo 20 preguntas."
    }),
    _ts_metadata("design:type", Number)
], AsistirTareaIaDto.prototype, "cantidadPreguntas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.TIPOS_PREGUNTA,
        isArray: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMinSize)(1, {
        message: "Seleccione al menos un tipo de pregunta."
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_PREGUNTA, {
        each: true,
        message: "Tipo de pregunta no válido."
    }),
    _ts_metadata("design:type", Array)
], AsistirTareaIaDto.prototype, "tiposPregunta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: DIFICULTADES_TAREA_IA,
        default: "intermedio"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(DIFICULTADES_TAREA_IA, {
        message: "Nivel de dificultad inválido."
    }),
    _ts_metadata("design:type", typeof DificultadTareaIa === "undefined" ? Object : DificultadTareaIa)
], AsistirTareaIaDto.prototype, "dificultad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Incluir problemas contextualizados de la vida cotidiana."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(600),
    _ts_metadata("design:type", String)
], AsistirTareaIaDto.prototype, "indicaciones", void 0);

//# sourceMappingURL=tarea-ia.dto.js.map