"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReporteMarcacionesQueryDto", {
    enumerable: true,
    get: function() {
        return ReporteMarcacionesQueryDto;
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
let ReporteMarcacionesQueryDto = class ReporteMarcacionesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-01"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ReporteMarcacionesQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-31"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ReporteMarcacionesQueryDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Sección (solo estudiantes matriculados en ella)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ReporteMarcacionesQueryDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ReporteMarcacionesQueryDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.TIPOS_PERSONA_MARCACION
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.TIPOS_PERSONA_MARCACION),
    _ts_metadata("design:type", typeof TipoPersonaMarcacion === "undefined" ? Object : TipoPersonaMarcacion)
], ReporteMarcacionesQueryDto.prototype, "tipoPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco de la página anterior"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ReporteMarcacionesQueryDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 50,
        maximum: _constants.LIMITE_REPORTE_MAXIMO
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(_constants.LIMITE_REPORTE_MAXIMO),
    _ts_metadata("design:type", Number)
], ReporteMarcacionesQueryDto.prototype, "limit", void 0);

//# sourceMappingURL=reporte-marcaciones-query.dto.js.map