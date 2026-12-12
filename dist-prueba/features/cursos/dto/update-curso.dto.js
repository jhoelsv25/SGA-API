"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateCursoDto", {
    enumerable: true,
    get: function() {
        return UpdateCursoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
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
let UpdateCursoDto = class UpdateCursoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código único de la asignatura",
        example: "MAT",
        maxLength: 20
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El código debe ser un texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El código no puede estar vacío."
    }),
    (0, _classvalidator.MaxLength)(20, {
        message: "El código no puede exceder 20 caracteres."
    }),
    _ts_metadata("design:type", String)
], UpdateCursoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre oficial de la asignatura",
        example: "Matemática",
        maxLength: 100
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser un texto."
    }),
    (0, _classvalidator.MaxLength)(100, {
        message: "El nombre no puede exceder 100 caracteres."
    }),
    _ts_metadata("design:type", String)
], UpdateCursoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Área curricular según MINEDU o Taller",
        enum: _areascurricularesconstant.AREAS_CURRICULARES,
        example: "matematica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_areascurricularesconstant.AREAS_CURRICULARES, {
        message: "El área curricular elegida no es válida."
    }),
    _ts_metadata("design:type", typeof AreaCurricular === "undefined" ? Object : AreaCurricular)
], UpdateCursoDto.prototype, "areaCurricular", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Descripción o sumilla del curso",
        maxLength: 500
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "La descripción debe ser un texto."
    }),
    (0, _classvalidator.MaxLength)(500, {
        message: "La descripción no puede exceder 500 caracteres."
    }),
    _ts_metadata("design:type", String)
], UpdateCursoDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Color hexadecimal identificador",
        example: "#2563EB"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El color debe ser un texto."
    }),
    (0, _classvalidator.Matches)(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, {
        message: "Elija un color válido."
    }),
    _ts_metadata("design:type", String)
], UpdateCursoDto.prototype, "colorHex", void 0);

//# sourceMappingURL=update-curso.dto.js.map