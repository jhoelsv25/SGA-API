"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CursoResponseDto", {
    enumerable: true,
    get: function() {
        return CursoResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _areascurricularesconstant = require("../constants/areas-curriculares.constant");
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
let CursoResponseDto = class CursoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID único del curso",
        example: "b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22"
    }),
    _ts_metadata("design:type", String)
], CursoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código único de la asignatura",
        example: "MAT"
    }),
    _ts_metadata("design:type", String)
], CursoResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de la asignatura",
        example: "Matemática"
    }),
    _ts_metadata("design:type", String)
], CursoResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Área curricular",
        example: "matematica"
    }),
    _ts_metadata("design:type", typeof _areascurricularesconstant.AreaCurricular === "undefined" ? Object : _areascurricularesconstant.AreaCurricular)
], CursoResponseDto.prototype, "areaCurricular", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre legible del área curricular",
        example: "Matemática"
    }),
    _ts_metadata("design:type", String)
], CursoResponseDto.prototype, "areaCurricularNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Descripción o sumilla del curso"
    }),
    _ts_metadata("design:type", Object)
], CursoResponseDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Color hexadecimal identificador",
        example: "#2563EB"
    }),
    _ts_metadata("design:type", Object)
], CursoResponseDto.prototype, "colorHex", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si el curso se encuentra activo en el catálogo",
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], CursoResponseDto.prototype, "activo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de baja o eliminación lógica"
    }),
    _ts_metadata("design:type", Object)
], CursoResponseDto.prototype, "eliminadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación"
    }),
    _ts_metadata("design:type", String)
], CursoResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última actualización"
    }),
    _ts_metadata("design:type", String)
], CursoResponseDto.prototype, "actualizadoEn", void 0);

//# sourceMappingURL=curso-response.dto.js.map