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
    get AsignarDocenteResultadoDto () {
        return AsignarDocenteResultadoDto;
    },
    get CargaDocenteDetalleDto () {
        return CargaDocenteDetalleDto;
    },
    get CargaDocenteResumenDto () {
        return CargaDocenteResumenDto;
    },
    get CargaSeccionResponseDto () {
        return CargaSeccionResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _cargaacademicaitemdto = require("./carga-academica-item.dto");
const _cursodocenteitemdto = require("./curso-docente-item.dto");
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
let CargaDocenteResumenDto = class CargaDocenteResumenDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Horas pedagógicas asignadas al docente en el año escolar",
        example: 24
    }),
    _ts_metadata("design:type", Number)
], CargaDocenteResumenDto.prototype, "horasAsignadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Jornada laboral del docente en horas pedagógicas semanales",
        example: 30
    }),
    _ts_metadata("design:type", Number)
], CargaDocenteResumenDto.prototype, "jornadaHoras", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si las horas asignadas superan la jornada laboral del docente",
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], CargaDocenteResumenDto.prototype, "excede", void 0);
let AsignarDocenteResultadoDto = class AsignarDocenteResultadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Item de carga académica del curso_seccion actualizado",
        type: _cargaacademicaitemdto.CargaAcademicaItemDto
    }),
    _ts_metadata("design:type", typeof _cargaacademicaitemdto.CargaAcademicaItemDto === "undefined" ? Object : _cargaacademicaitemdto.CargaAcademicaItemDto)
], AsignarDocenteResultadoDto.prototype, "item", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Resumen de la carga horaria del docente",
        type: CargaDocenteResumenDto
    }),
    _ts_metadata("design:type", typeof CargaDocenteResumenDto === "undefined" ? Object : CargaDocenteResumenDto)
], AsignarDocenteResultadoDto.prototype, "cargaDocente", void 0);
let CargaSeccionResponseDto = class CargaSeccionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID de la sección consultada",
        example: "sec-5a"
    }),
    _ts_metadata("design:type", String)
], CargaSeccionResponseDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de cursos de la sección con sus docentes y horas",
        type: [
            _cargaacademicaitemdto.CargaAcademicaItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], CargaSeccionResponseDto.prototype, "items", void 0);
let CargaDocenteDetalleDto = class CargaDocenteDetalleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del docente consultado",
        example: "doc-quispe"
    }),
    _ts_metadata("design:type", String)
], CargaDocenteDetalleDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Jornada laboral del docente en horas pedagógicas semanales",
        example: 30
    }),
    _ts_metadata("design:type", Number)
], CargaDocenteDetalleDto.prototype, "jornadaHoras", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de horas pedagógicas asignadas en el año lectivo",
        example: 6
    }),
    _ts_metadata("design:type", Number)
], CargaDocenteDetalleDto.prototype, "horasAsignadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si las horas asignadas superan la jornada laboral",
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], CargaDocenteDetalleDto.prototype, "excede", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de cursos y secciones asignados al docente en el año",
        type: [
            _cursodocenteitemdto.CursoDocenteItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], CargaDocenteDetalleDto.prototype, "cursos", void 0);

//# sourceMappingURL=carga-academica-response.dto.js.map