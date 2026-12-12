"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OcrDocumentoEstudianteResponseDto", {
    enumerable: true,
    get: function() {
        return OcrDocumentoEstudianteResponseDto;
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
let OcrDocumentoEstudianteResponseDto = class OcrDocumentoEstudianteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "71234567"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoEstudianteResponseDto.prototype, "dni", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "QUISPE"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoEstudianteResponseDto.prototype, "apellidoPaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "MAMANI"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoEstudianteResponseDto.prototype, "apellidoMaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "LUCÍA VALERIA"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoEstudianteResponseDto.prototype, "nombres", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "2015-04-12"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoEstudianteResponseDto.prototype, "fechaNacimiento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        enum: [
            "M",
            "F"
        ]
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoEstudianteResponseDto.prototype, "sexo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "mistral"
    }),
    _ts_metadata("design:type", String)
], OcrDocumentoEstudianteResponseDto.prototype, "estrategia", void 0);

//# sourceMappingURL=ocr-documento-estudiante.dto.js.map