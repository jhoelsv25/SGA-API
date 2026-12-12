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
    get CrearObservacionHorarioDto () {
        return CrearObservacionHorarioDto;
    },
    get ObservacionHorarioResponseDto () {
        return ObservacionHorarioResponseDto;
    },
    get TIPOS_OBSERVACION_HORARIO () {
        return TIPOS_OBSERVACION_HORARIO;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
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
const TIPOS_OBSERVACION_HORARIO = [
    "nota",
    "observacion",
    "cambio"
];
let CrearObservacionHorarioDto = class CrearObservacionHorarioDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del bloque horario específico al que se asocia la observación (opcional)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El bloque de horario no es válido."
    }),
    _ts_metadata("design:type", String)
], CrearObservacionHorarioDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: TIPOS_OBSERVACION_HORARIO,
        default: "observacion",
        description: "Clasificación del registro histórico"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(TIPOS_OBSERVACION_HORARIO),
    _ts_metadata("design:type", typeof TipoObservacionHorario === "undefined" ? Object : TipoObservacionHorario)
], CrearObservacionHorarioDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Contenido de la nota u observación histórica del horario",
        example: "Se movió Matemática del jueves al viernes por coordinación de área.",
        maxLength: 1000
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Escriba una nota u observación."
    }),
    (0, _classvalidator.MaxLength)(1000, {
        message: "La observación no puede superar los 1000 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearObservacionHorarioDto.prototype, "contenido", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Enlace URL opcional de documento o sustento (ej. Google Drive, PDF)",
        example: "https://drive.google.com/file/d/...",
        maxLength: 500
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUrl)({
        require_protocol: true,
        protocols: [
            "http",
            "https"
        ]
    }, {
        message: "Ingrese una URL válida que empiece con http:// o https://."
    }),
    (0, _classvalidator.MaxLength)(500, {
        message: "La URL no puede superar los 500 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearObservacionHorarioDto.prototype, "documentoUrl", void 0);
let ObservacionHorarioResponseDto = class ObservacionHorarioResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ObservacionHorarioResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ObservacionHorarioResponseDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ObservacionHorarioResponseDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ObservacionHorarioResponseDto.prototype, "diaSemana", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ObservacionHorarioResponseDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ObservacionHorarioResponseDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ObservacionHorarioResponseDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: TIPOS_OBSERVACION_HORARIO
    }),
    _ts_metadata("design:type", typeof TipoObservacionHorario === "undefined" ? Object : TipoObservacionHorario)
], ObservacionHorarioResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ObservacionHorarioResponseDto.prototype, "contenido", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ObservacionHorarioResponseDto.prototype, "documentoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ObservacionHorarioResponseDto.prototype, "autorId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ObservacionHorarioResponseDto.prototype, "autorNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ObservacionHorarioResponseDto.prototype, "autorRol", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ObservacionHorarioResponseDto.prototype, "creadoEn", void 0);

//# sourceMappingURL=observacion-horario.dto.js.map