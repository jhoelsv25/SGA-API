"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GradoResponseDto", {
    enumerable: true,
    get: function() {
        return GradoResponseDto;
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
let GradoResponseDto = class GradoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID único del grado",
        example: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
    }),
    _ts_metadata("design:type", String)
], GradoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número de grado (1 a 5)",
        example: 1
    }),
    _ts_metadata("design:type", Number)
], GradoResponseDto.prototype, "numero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre visible del grado",
        example: "1.° de secundaria"
    }),
    _ts_metadata("design:type", String)
], GradoResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación"
    }),
    _ts_metadata("design:type", String)
], GradoResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última actualización"
    }),
    _ts_metadata("design:type", String)
], GradoResponseDto.prototype, "actualizadoEn", void 0);

//# sourceMappingURL=grado-response.dto.js.map