"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PretestResponseDto", {
    enumerable: true,
    get: function() {
        return PretestResponseDto;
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
let PretestResponseDto = class PretestResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CSP"
    }),
    _ts_metadata("design:type", typeof Indicador === "undefined" ? Object : Indicador)
], PretestResponseDto.prototype, "indicador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "I Bimestre 2026"
    }),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "periodoDescrito", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-03-01"
    }),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-05-08"
    }),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 942
    }),
    _ts_metadata("design:type", Number)
], PretestResponseDto.prototype, "numerador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1200
    }),
    _ts_metadata("design:type", Number)
], PretestResponseDto.prototype, "denominador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 78.5
    }),
    _ts_metadata("design:type", Number)
], PretestResponseDto.prototype, "porcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "78.50 %"
    }),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "porcentajeTexto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Hojas físicas de firma de la subdirección"
    }),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "fuente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], PretestResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "registradoPorId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        required: false
    }),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "registradoPorNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PretestResponseDto.prototype, "creadoEn", void 0);

//# sourceMappingURL=pretest-response.dto.js.map