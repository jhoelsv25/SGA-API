"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "VariableSistemaResponseDto", {
    enumerable: true,
    get: function() {
        return VariableSistemaResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let VariableSistemaResponseDto = class VariableSistemaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], VariableSistemaResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "sesion.tolerancia_ingreso_min"
    }),
    _ts_metadata("design:type", String)
], VariableSistemaResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Tolerancia al firmar el ingreso antes de contar minutos perdidos"
    }),
    _ts_metadata("design:type", String)
], VariableSistemaResponseDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "sesiones"
    }),
    _ts_metadata("design:type", String)
], VariableSistemaResponseDto.prototype, "modulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "entero"
    }),
    _ts_metadata("design:type", typeof _constants.VariableTipo === "undefined" ? Object : _constants.VariableTipo)
], VariableSistemaResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "15"
    }),
    _ts_metadata("design:type", String)
], VariableSistemaResponseDto.prototype, "valor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "minutos",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], VariableSistemaResponseDto.prototype, "unidad", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 0,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], VariableSistemaResponseDto.prototype, "valorMinimo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 60,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], VariableSistemaResponseDto.prototype, "valorMaximo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], VariableSistemaResponseDto.prototype, "editable", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], VariableSistemaResponseDto.prototype, "cargaEnAplicacion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], VariableSistemaResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Ajuste de tolerancia",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], VariableSistemaResponseDto.prototype, "motivoCambio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "a43...",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], VariableSistemaResponseDto.prototype, "actualizadoPorId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Jhoel Silvestre",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], VariableSistemaResponseDto.prototype, "actualizadoPorNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-08T12:00:00Z"
    }),
    _ts_metadata("design:type", String)
], VariableSistemaResponseDto.prototype, "creadoEn", void 0);

//# sourceMappingURL=variable-response.dto.js.map