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
    get PlanEstudioItemDto () {
        return PlanEstudioItemDto;
    },
    get PlanEstudioResponseDto () {
        return PlanEstudioResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _cursos = require("../../cursos");
const _grados = require("../../grados");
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
let PlanEstudioItemDto = class PlanEstudioItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la asignación en el plan de estudios"
    }),
    _ts_metadata("design:type", String)
], PlanEstudioItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del grado asociado"
    }),
    _ts_metadata("design:type", String)
], PlanEstudioItemDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del curso asignado"
    }),
    _ts_metadata("design:type", String)
], PlanEstudioItemDto.prototype, "cursoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Horas pedagógicas semanales",
        example: 6
    }),
    _ts_metadata("design:type", Number)
], PlanEstudioItemDto.prototype, "horasSemanales", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado activo de la asignación",
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], PlanEstudioItemDto.prototype, "activo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Detalle completo del curso",
        type: _cursos.CursoResponseDto
    }),
    _ts_metadata("design:type", typeof _cursos.CursoResponseDto === "undefined" ? Object : _cursos.CursoResponseDto)
], PlanEstudioItemDto.prototype, "curso", void 0);
let PlanEstudioResponseDto = class PlanEstudioResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del grado",
        example: "84541be5-b6b4-42ca-8480-080c08fb40c9"
    }),
    _ts_metadata("design:type", String)
], PlanEstudioResponseDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Información del grado",
        type: _grados.GradoResponseDto
    }),
    _ts_metadata("design:type", typeof _grados.GradoResponseDto === "undefined" ? Object : _grados.GradoResponseDto)
], PlanEstudioResponseDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total acumulado de horas semanales del grado",
        example: 35
    }),
    _ts_metadata("design:type", Number)
], PlanEstudioResponseDto.prototype, "totalHoras", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Listado de cursos asignados al plan de estudios",
        type: [
            PlanEstudioItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PlanEstudioResponseDto.prototype, "cursos", void 0);

//# sourceMappingURL=plan-estudio-response.dto.js.map