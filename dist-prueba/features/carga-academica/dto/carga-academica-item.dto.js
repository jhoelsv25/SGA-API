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
    get CargaAcademicaItemDto () {
        return CargaAcademicaItemDto;
    },
    get DocenteCargaItemDto () {
        return DocenteCargaItemDto;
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
let DocenteCargaItemDto = class DocenteCargaItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del docente",
        example: "doc-quispe"
    }),
    _ts_metadata("design:type", String)
], DocenteCargaItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código institucional del docente",
        example: "DOC010"
    }),
    _ts_metadata("design:type", String)
], DocenteCargaItemDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre completo del docente",
        example: "Luis Quispe Mamani"
    }),
    _ts_metadata("design:type", String)
], DocenteCargaItemDto.prototype, "nombreCompleto", void 0);
let CargaAcademicaItemDto = class CargaAcademicaItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del registro de curso_seccion",
        example: "cs-mat-5a"
    }),
    _ts_metadata("design:type", String)
], CargaAcademicaItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del curso",
        example: "curso-mat"
    }),
    _ts_metadata("design:type", String)
], CargaAcademicaItemDto.prototype, "cursoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del curso",
        example: "Matemática"
    }),
    _ts_metadata("design:type", String)
], CargaAcademicaItemDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Color hexadecimal asignado al curso para horarios",
        example: "#2563EB",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], CargaAcademicaItemDto.prototype, "colorHex", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Horas pedagógicas semanales del plan de estudios",
        example: 6
    }),
    _ts_metadata("design:type", Number)
], CargaAcademicaItemDto.prototype, "horasPlan", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Horas pedagógicas semanales programadas en el horario",
        example: 6
    }),
    _ts_metadata("design:type", Number)
], CargaAcademicaItemDto.prototype, "horasHorario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Docente asignado al curso de la sección, o null si está pendiente",
        nullable: true,
        type: DocenteCargaItemDto
    }),
    _ts_metadata("design:type", Object)
], CargaAcademicaItemDto.prototype, "docente", void 0);

//# sourceMappingURL=carga-academica-item.dto.js.map