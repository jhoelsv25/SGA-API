"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculaQueryDto", {
    enumerable: true,
    get: function() {
        return MatriculaQueryDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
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
let MatriculaQueryDto = class MatriculaQueryDto {
    constructor(){
        this.limit = 20;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la siguiente página de matrículas"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], MatriculaQueryDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por año académico"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all"),
    _ts_metadata("design:type", String)
], MatriculaQueryDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por grado"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all"),
    _ts_metadata("design:type", String)
], MatriculaQueryDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por sección"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all"),
    _ts_metadata("design:type", String)
], MatriculaQueryDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por tipo (nuevo, continuador, traslado)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], MatriculaQueryDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por estado (matriculado, retirado, trasladado, culminado)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], MatriculaQueryDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Búsqueda por nombres, apellidos, documento o código de matrícula"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], MatriculaQueryDto.prototype, "search", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Límite de registros por página",
        default: 20
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], MatriculaQueryDto.prototype, "limit", void 0);

//# sourceMappingURL=matricula-query.dto.js.map