"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "FilterCursoDto", {
    enumerable: true,
    get: function() {
        return FilterCursoDto;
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
let FilterCursoDto = class FilterCursoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por estado del curso",
        enum: [
            "activo",
            "inactivo",
            "todos"
        ],
        default: "activo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        "activo",
        "inactivo",
        "todos"
    ], {
        message: "El estado del filtro no es válido."
    }),
    _ts_metadata("design:type", String)
], FilterCursoDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por área curricular",
        enum: _areascurricularesconstant.AREAS_CURRICULARES
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_areascurricularesconstant.AREAS_CURRICULARES, {
        message: "El área curricular elegida no es válida."
    }),
    _ts_metadata("design:type", typeof AreaCurricular === "undefined" ? Object : AreaCurricular)
], FilterCursoDto.prototype, "areaCurricular", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Búsqueda textual por código o nombre del curso"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], FilterCursoDto.prototype, "search", void 0);

//# sourceMappingURL=filter-curso.dto.js.map