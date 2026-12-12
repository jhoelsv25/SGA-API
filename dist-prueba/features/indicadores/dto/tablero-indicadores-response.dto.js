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
    get DetalleCursoDocenteIndicadorDto () {
        return DetalleCursoDocenteIndicadorDto;
    },
    get TableroIndicadoresResponseDto () {
        return TableroIndicadoresResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _indicadorcalculadodto = require("./indicador-calculado.dto");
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
let DetalleCursoDocenteIndicadorDto = class DetalleCursoDocenteIndicadorDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DetalleCursoDocenteIndicadorDto.prototype, "cursoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DetalleCursoDocenteIndicadorDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DetalleCursoDocenteIndicadorDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DetalleCursoDocenteIndicadorDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DetalleCursoDocenteIndicadorDto.prototype, "gradoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>_indicadorcalculadodto.IndicadorCalculadoDto
    }),
    _ts_metadata("design:type", typeof _indicadorcalculadodto.IndicadorCalculadoDto === "undefined" ? Object : _indicadorcalculadodto.IndicadorCalculadoDto)
], DetalleCursoDocenteIndicadorDto.prototype, "csp", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>_indicadorcalculadodto.IndicadorCalculadoDto
    }),
    _ts_metadata("design:type", typeof _indicadorcalculadodto.IndicadorCalculadoDto === "undefined" ? Object : _indicadorcalculadodto.IndicadorCalculadoDto)
], DetalleCursoDocenteIndicadorDto.prototype, "igm", void 0);
let TableroIndicadoresResponseDto = class TableroIndicadoresResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TableroIndicadoresResponseDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TableroIndicadoresResponseDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], TableroIndicadoresResponseDto.prototype, "enCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>_indicadorcalculadodto.IndicadorCalculadoDto
    }),
    _ts_metadata("design:type", typeof _indicadorcalculadodto.IndicadorCalculadoDto === "undefined" ? Object : _indicadorcalculadodto.IndicadorCalculadoDto)
], TableroIndicadoresResponseDto.prototype, "csp", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>_indicadorcalculadodto.IndicadorCalculadoDto
    }),
    _ts_metadata("design:type", typeof _indicadorcalculadodto.IndicadorCalculadoDto === "undefined" ? Object : _indicadorcalculadodto.IndicadorCalculadoDto)
], TableroIndicadoresResponseDto.prototype, "isa", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>_indicadorcalculadodto.IndicadorCalculadoDto
    }),
    _ts_metadata("design:type", typeof _indicadorcalculadodto.IndicadorCalculadoDto === "undefined" ? Object : _indicadorcalculadodto.IndicadorCalculadoDto)
], TableroIndicadoresResponseDto.prototype, "igm", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DetalleCursoDocenteIndicadorDto
        ],
        required: false
    }),
    _ts_metadata("design:type", Array)
], TableroIndicadoresResponseDto.prototype, "detallePorCursos", void 0);

//# sourceMappingURL=tablero-indicadores-response.dto.js.map