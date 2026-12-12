"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MisIndicadoresDocenteResponseDto", {
    enumerable: true,
    get: function() {
        return MisIndicadoresDocenteResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _indicadorcalculadodto = require("./indicador-calculado.dto");
const _tableroindicadoresresponsedto = require("./tablero-indicadores-response.dto");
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
let MisIndicadoresDocenteResponseDto = class MisIndicadoresDocenteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MisIndicadoresDocenteResponseDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MisIndicadoresDocenteResponseDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MisIndicadoresDocenteResponseDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MisIndicadoresDocenteResponseDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], MisIndicadoresDocenteResponseDto.prototype, "enCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>_indicadorcalculadodto.IndicadorCalculadoDto
    }),
    _ts_metadata("design:type", typeof _indicadorcalculadodto.IndicadorCalculadoDto === "undefined" ? Object : _indicadorcalculadodto.IndicadorCalculadoDto)
], MisIndicadoresDocenteResponseDto.prototype, "csp", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>_indicadorcalculadodto.IndicadorCalculadoDto
    }),
    _ts_metadata("design:type", typeof _indicadorcalculadodto.IndicadorCalculadoDto === "undefined" ? Object : _indicadorcalculadodto.IndicadorCalculadoDto)
], MisIndicadoresDocenteResponseDto.prototype, "igm", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            _tableroindicadoresresponsedto.DetalleCursoDocenteIndicadorDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MisIndicadoresDocenteResponseDto.prototype, "cursos", void 0);

//# sourceMappingURL=mis-indicadores-response.dto.js.map