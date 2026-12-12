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
    get HistorialMedicionResponseDto () {
        return HistorialMedicionResponseDto;
    },
    get MedicionBimestreResponseDto () {
        return MedicionBimestreResponseDto;
    },
    get MedicionIndicadorItemDto () {
        return MedicionIndicadorItemDto;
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
let MedicionIndicadorItemDto = class MedicionIndicadorItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CSP"
    }),
    _ts_metadata("design:type", typeof Indicador === "undefined" ? Object : Indicador)
], MedicionIndicadorItemDto.prototype, "indicador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1140
    }),
    _ts_metadata("design:type", Number)
], MedicionIndicadorItemDto.prototype, "numerador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1180
    }),
    _ts_metadata("design:type", Number)
], MedicionIndicadorItemDto.prototype, "denominador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 96.61
    }),
    _ts_metadata("design:type", Number)
], MedicionIndicadorItemDto.prototype, "porcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "96.61 %"
    }),
    _ts_metadata("design:type", String)
], MedicionIndicadorItemDto.prototype, "porcentajeTexto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Object)
], MedicionIndicadorItemDto.prototype, "desglose", void 0);
let MedicionBimestreResponseDto = class MedicionBimestreResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MedicionBimestreResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MedicionBimestreResponseDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MedicionBimestreResponseDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], MedicionBimestreResponseDto.prototype, "version", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], MedicionBimestreResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MedicionBimestreResponseDto.prototype, "motivoCambio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MedicionBimestreResponseDto.prototype, "cerradaPorId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        required: false
    }),
    _ts_metadata("design:type", String)
], MedicionBimestreResponseDto.prototype, "cerradaPorNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MedicionBimestreResponseDto.prototype, "cerradaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MedicionIndicadorItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MedicionBimestreResponseDto.prototype, "indicadores", void 0);
let HistorialMedicionResponseDto = class HistorialMedicionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], HistorialMedicionResponseDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], HistorialMedicionResponseDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MedicionBimestreResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], HistorialMedicionResponseDto.prototype, "versiones", void 0);

//# sourceMappingURL=medicion-response.dto.js.map