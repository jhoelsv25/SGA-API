"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OcrDocumentoPersonaResponseDto", {
    enumerable: true,
    get: function() {
        return OcrDocumentoPersonaResponseDto;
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
let OcrDocumentoPersonaResponseDto = class OcrDocumentoPersonaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "45678912"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoPersonaResponseDto.prototype, "dni", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "QUISPE"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoPersonaResponseDto.prototype, "apellidoPaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "MAMANI"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoPersonaResponseDto.prototype, "apellidoMaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "MARÍA ELENA"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoPersonaResponseDto.prototype, "nombres", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        example: "1988-05-14"
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoPersonaResponseDto.prototype, "fechaNacimiento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        enum: [
            "M",
            "F"
        ]
    }),
    _ts_metadata("design:type", Object)
], OcrDocumentoPersonaResponseDto.prototype, "sexo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "mistral"
    }),
    _ts_metadata("design:type", String)
], OcrDocumentoPersonaResponseDto.prototype, "estrategia", void 0);

//# sourceMappingURL=ocr-documento-persona.dto.js.map