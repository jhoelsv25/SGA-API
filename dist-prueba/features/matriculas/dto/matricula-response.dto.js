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
    get ApoderadoMatriculaItemDto () {
        return ApoderadoMatriculaItemDto;
    },
    get MatriculaCreatedResponseDto () {
        return MatriculaCreatedResponseDto;
    },
    get MatriculaEstudianteItemDto () {
        return MatriculaEstudianteItemDto;
    },
    get MatriculaMasivaResultadoDto () {
        return MatriculaMasivaResultadoDto;
    },
    get MatriculaNoProcesadaItemDto () {
        return MatriculaNoProcesadaItemDto;
    },
    get MatriculaResponseDto () {
        return MatriculaResponseDto;
    },
    get PaginatedMatriculasResponseDto () {
        return PaginatedMatriculasResponseDto;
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
let MatriculaEstudianteItemDto = class MatriculaEstudianteItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaEstudianteItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaEstudianteItemDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaEstudianteItemDto.prototype, "nombres", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaEstudianteItemDto.prototype, "apellidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaEstudianteItemDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaEstudianteItemDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaEstudianteItemDto.prototype, "estado", void 0);
let ApoderadoMatriculaItemDto = class ApoderadoMatriculaItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ApoderadoMatriculaItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Juan Pérez Quispe"
    }),
    _ts_metadata("design:type", String)
], ApoderadoMatriculaItemDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "dni"
    }),
    _ts_metadata("design:type", String)
], ApoderadoMatriculaItemDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "40123456"
    }),
    _ts_metadata("design:type", String)
], ApoderadoMatriculaItemDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "padre"
    }),
    _ts_metadata("design:type", String)
], ApoderadoMatriculaItemDto.prototype, "parentesco", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "987654321",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ApoderadoMatriculaItemDto.prototype, "telefono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], ApoderadoMatriculaItemDto.prototype, "esPrincipal", void 0);
let MatriculaResponseDto = class MatriculaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-000001"
    }),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-01"
    }),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "fechaMatricula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "nuevo",
        enum: [
            "nuevo",
            "continuador",
            "traslado"
        ]
    }),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "matriculado",
        enum: [
            "matriculado",
            "retirado",
            "trasladado",
            "culminado"
        ]
    }),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], MatriculaResponseDto.prototype, "esRepitente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "I.E. Los Próceres"
    }),
    _ts_metadata("design:type", Object)
], MatriculaResponseDto.prototype, "colegioProcedencia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-08-15"
    }),
    _ts_metadata("design:type", Object)
], MatriculaResponseDto.prototype, "fechaRetiro", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Cambio de domicilio"
    }),
    _ts_metadata("design:type", Object)
], MatriculaResponseDto.prototype, "motivoRetiro", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], MatriculaResponseDto.prototype, "observaciones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 2027
    }),
    _ts_metadata("design:type", Number)
], MatriculaResponseDto.prototype, "anioNumero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], MatriculaResponseDto.prototype, "gradoNumero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "1.° de Secundaria"
    }),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "gradoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "A"
    }),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: MatriculaEstudianteItemDto
    }),
    _ts_metadata("design:type", typeof MatriculaEstudianteItemDto === "undefined" ? Object : MatriculaEstudianteItemDto)
], MatriculaResponseDto.prototype, "estudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            ApoderadoMatriculaItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MatriculaResponseDto.prototype, "apoderados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaResponseDto.prototype, "creadoEn", void 0);
let MatriculaCreatedResponseDto = class MatriculaCreatedResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: MatriculaResponseDto
    }),
    _ts_metadata("design:type", typeof MatriculaResponseDto === "undefined" ? Object : MatriculaResponseDto)
], MatriculaCreatedResponseDto.prototype, "matricula", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Advertencia si el estudiante no tiene apoderado principal registrado",
        example: "El estudiante no tiene apoderado principal registrado. Regístrelo para que reciba la libreta."
    }),
    _ts_metadata("design:type", Object)
], MatriculaCreatedResponseDto.prototype, "advertencia", void 0);
let MatriculaNoProcesadaItemDto = class MatriculaNoProcesadaItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaNoProcesadaItemDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaNoProcesadaItemDto.prototype, "estudianteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MatriculaNoProcesadaItemDto.prototype, "motivo", void 0);
let MatriculaMasivaResultadoDto = class MatriculaMasivaResultadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Se matricularon 30 estudiantes en 5.° A. 3 no se matricularon; revise el detalle."
    }),
    _ts_metadata("design:type", String)
], MatriculaMasivaResultadoDto.prototype, "message", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 30
    }),
    _ts_metadata("design:type", Number)
], MatriculaMasivaResultadoDto.prototype, "totalMatriculados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 3
    }),
    _ts_metadata("design:type", Number)
], MatriculaMasivaResultadoDto.prototype, "totalNoMatriculados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MatriculaResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MatriculaMasivaResultadoDto.prototype, "matriculados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MatriculaNoProcesadaItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MatriculaMasivaResultadoDto.prototype, "noMatriculados", void 0);
let PaginatedMatriculasResponseDto = class PaginatedMatriculasResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MatriculaResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedMatriculasResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la página siguiente, o null si es la última",
        example: "eyJjcmVhZG9FbiI6IjIwMjctMDMtMDEiLCJpZCI6IjEyMyJ9"
    }),
    _ts_metadata("design:type", Object)
], PaginatedMatriculasResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedMatriculasResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], PaginatedMatriculasResponseDto.prototype, "limit", void 0);

//# sourceMappingURL=matricula-response.dto.js.map