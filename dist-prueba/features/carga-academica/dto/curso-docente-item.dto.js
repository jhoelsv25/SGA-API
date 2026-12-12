"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CursoDocenteItemDto", {
    enumerable: true,
    get: function() {
        return CursoDocenteItemDto;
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
let CursoDocenteItemDto = class CursoDocenteItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del registro de curso_seccion",
        example: "cs-mat-5a"
    }),
    _ts_metadata("design:type", String)
], CursoDocenteItemDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del curso",
        example: "Matemática"
    }),
    _ts_metadata("design:type", String)
], CursoDocenteItemDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID de la sección",
        example: "sec-5a"
    }),
    _ts_metadata("design:type", String)
], CursoDocenteItemDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número del grado escolar (1 a 5)",
        example: 5
    }),
    _ts_metadata("design:type", Number)
], CursoDocenteItemDto.prototype, "gradoNumero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre o letra de la sección",
        example: "A"
    }),
    _ts_metadata("design:type", String)
], CursoDocenteItemDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Horas pedagógicas semanales del plan de estudios",
        example: 6
    }),
    _ts_metadata("design:type", Number)
], CursoDocenteItemDto.prototype, "horas", void 0);

//# sourceMappingURL=curso-docente-item.dto.js.map