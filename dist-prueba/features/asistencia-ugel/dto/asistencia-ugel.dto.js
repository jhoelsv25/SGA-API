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
    get AnularNovedadDto () {
        return AnularNovedadDto;
    },
    get CrearNovedadDto () {
        return CrearNovedadDto;
    },
    get MesQueryDto () {
        return MesQueryDto;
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
const FECHA = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const MSG_FECHA = "La fecha debe tener el formato AAAA-MM-DD.";
let MesQueryDto = class MesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-(0[1-9]|1[0-2])$/, {
        message: "El mes debe tener el formato AAAA-MM."
    }),
    _ts_metadata("design:type", String)
], MesQueryDto.prototype, "mes", void 0);
let CrearNovedadDto = class CrearNovedadDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], CrearNovedadDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.CODIGOS_TIPO_NOVEDAD
    }),
    (0, _classvalidator.IsIn)(_constants.CODIGOS_TIPO_NOVEDAD, {
        message: "Elija el tipo de justificación."
    }),
    _ts_metadata("design:type", typeof TipoNovedad === "undefined" ? Object : TipoNovedad)
], CrearNovedadDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-05"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], CrearNovedadDto.prototype, "fechaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-05"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], CrearNovedadDto.prototype, "fechaHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Minutos del permiso; obligatorio si es sin goce"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(720),
    _ts_metadata("design:type", Number)
], CrearNovedadDto.prototype, "minutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Documento que lo acredita",
        example: "Papeleta N.° 12"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el documento que lo acredita."
    }),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], CrearNovedadDto.prototype, "documento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CrearNovedadDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: [
            "ingreso",
            "salida"
        ],
        description: "Solo omisión de marca"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        "ingreso",
        "salida"
    ], {
        message: "Indique si faltó el ingreso o la salida."
    }),
    _ts_metadata("design:type", String)
], CrearNovedadDto.prototype, "marcaOmitida", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Solo omisión de marca: cuándo se presentó el sustento (AAAA-MM-DDTHH:MM)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}[T ]([01]\d|2[0-3]):[0-5]\d$/, {
        message: "La presentación debe tener el formato AAAA-MM-DD HH:MM."
    }),
    _ts_metadata("design:type", String)
], CrearNovedadDto.prototype, "presentadoEn", void 0);
let AnularNovedadDto = class AnularNovedadDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el motivo de la anulación."
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], AnularNovedadDto.prototype, "motivo", void 0);

//# sourceMappingURL=asistencia-ugel.dto.js.map