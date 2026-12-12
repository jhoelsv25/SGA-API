"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstudianteDelApoderadoResponseDto", {
    enumerable: true,
    get: function() {
        return EstudianteDelApoderadoResponseDto;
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
let EstudianteDelApoderadoResponseDto = class EstudianteDelApoderadoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteDelApoderadoResponseDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteDelApoderadoResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteDelApoderadoResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteDelApoderadoResponseDto.prototype, "parentesco", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EstudianteDelApoderadoResponseDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EstudianteDelApoderadoResponseDto.prototype, "seccionNombre", void 0);

//# sourceMappingURL=estudiante-del-apoderado-response.dto.js.map