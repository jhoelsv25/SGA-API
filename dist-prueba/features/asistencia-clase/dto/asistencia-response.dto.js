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
    get AsistenciaColegioDto () {
        return AsistenciaColegioDto;
    },
    get AsistenciaCursoDto () {
        return AsistenciaCursoDto;
    },
    get AsistenciaEstudianteResponseDto () {
        return AsistenciaEstudianteResponseDto;
    },
    get AsistenciaSeccionResponseDto () {
        return AsistenciaSeccionResponseDto;
    },
    get EntradaColegioDto () {
        return EntradaColegioDto;
    },
    get EstudianteListaAsistenciaDto () {
        return EstudianteListaAsistenciaDto;
    },
    get EstudianteVinculadoAsistenciaDto () {
        return EstudianteVinculadoAsistenciaDto;
    },
    get GuardarAsistenciaResponseDto () {
        return GuardarAsistenciaResponseDto;
    },
    get IncidenciaCursoDto () {
        return IncidenciaCursoDto;
    },
    get ListaAsistenciaSesionResponseDto () {
        return ListaAsistenciaSesionResponseDto;
    },
    get ResumenAsistenciaDto () {
        return ResumenAsistenciaDto;
    },
    get ResumenEstudianteSeccionDto () {
        return ResumenEstudianteSeccionDto;
    },
    get SeccionConsultableDto () {
        return SeccionConsultableDto;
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
let EstudianteListaAsistenciaDto = class EstudianteListaAsistenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteListaAsistenciaDto.prototype, "matriculaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteListaAsistenciaDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteListaAsistenciaDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EstudianteListaAsistenciaDto.prototype, "fotoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "presente",
            "tardanza",
            "falta",
            "falta_justificada"
        ]
    }),
    _ts_metadata("design:type", typeof EstadoAsistencia === "undefined" ? Object : EstadoAsistencia)
], EstudianteListaAsistenciaDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EstudianteListaAsistenciaDto.prototype, "asistenciaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "true si no marcó entrada en la puerta ese día"
    }),
    _ts_metadata("design:type", Boolean)
], EstudianteListaAsistenciaDto.prototype, "noMarcoIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EstudianteListaAsistenciaDto.prototype, "justificacion", void 0);
let ListaAsistenciaSesionResponseDto = class ListaAsistenciaSesionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ListaAsistenciaSesionResponseDto.prototype, "sesionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ListaAsistenciaSesionResponseDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ListaAsistenciaSesionResponseDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ListaAsistenciaSesionResponseDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ListaAsistenciaSesionResponseDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "true si la fecha y el bimestre aún permiten modificar"
    }),
    _ts_metadata("design:type", Boolean)
], ListaAsistenciaSesionResponseDto.prototype, "editable", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EstudianteListaAsistenciaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ListaAsistenciaSesionResponseDto.prototype, "estudiantes", void 0);
let ResumenAsistenciaDto = class ResumenAsistenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenAsistenciaDto.prototype, "presentes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenAsistenciaDto.prototype, "tardanzas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenAsistenciaDto.prototype, "faltas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenAsistenciaDto.prototype, "faltasJustificadas", void 0);
let GuardarAsistenciaResponseDto = class GuardarAsistenciaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], GuardarAsistenciaResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenAsistenciaDto
    }),
    _ts_metadata("design:type", typeof ResumenAsistenciaDto === "undefined" ? Object : ResumenAsistenciaDto)
], GuardarAsistenciaResponseDto.prototype, "resumen", void 0);
let EntradaColegioDto = class EntradaColegioDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EntradaColegioDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "HH:mm"
    }),
    _ts_metadata("design:type", String)
], EntradaColegioDto.prototype, "hora", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof ResultadoMarcacion === "undefined" ? Object : ResultadoMarcacion)
], EntradaColegioDto.prototype, "resultado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EntradaColegioDto.prototype, "minutosTardanza", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], EntradaColegioDto.prototype, "justificada", void 0);
let AsistenciaColegioDto = class AsistenciaColegioDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EntradaColegioDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AsistenciaColegioDto.prototype, "entradas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ],
        description: "Días con clases sin marcación de entrada"
    }),
    _ts_metadata("design:type", Array)
], AsistenciaColegioDto.prototype, "faltasAlColegio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AsistenciaColegioDto.prototype, "puntuales", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AsistenciaColegioDto.prototype, "tardanzas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AsistenciaColegioDto.prototype, "fueraDeTurno", void 0);
let IncidenciaCursoDto = class IncidenciaCursoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del registro (para justificar una falta)"
    }),
    _ts_metadata("design:type", String)
], IncidenciaCursoDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], IncidenciaCursoDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof EstadoAsistencia === "undefined" ? Object : EstadoAsistencia)
], IncidenciaCursoDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IncidenciaCursoDto.prototype, "justificacion", void 0);
let AsistenciaCursoDto = class AsistenciaCursoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaCursoDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaCursoDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenAsistenciaDto
    }),
    _ts_metadata("design:type", typeof ResumenAsistenciaDto === "undefined" ? Object : ResumenAsistenciaDto)
], AsistenciaCursoDto.prototype, "totales", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            IncidenciaCursoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AsistenciaCursoDto.prototype, "incidencias", void 0);
let AsistenciaEstudianteResponseDto = class AsistenciaEstudianteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaEstudianteResponseDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaEstudianteResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaEstudianteResponseDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaEstudianteResponseDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: AsistenciaColegioDto
    }),
    _ts_metadata("design:type", typeof AsistenciaColegioDto === "undefined" ? Object : AsistenciaColegioDto)
], AsistenciaEstudianteResponseDto.prototype, "colegio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            AsistenciaCursoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AsistenciaEstudianteResponseDto.prototype, "cursos", void 0);
let ResumenEstudianteSeccionDto = class ResumenEstudianteSeccionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenEstudianteSeccionDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenEstudianteSeccionDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenEstudianteSeccionDto.prototype, "faltasColegio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenEstudianteSeccionDto.prototype, "tardanzasColegio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenAsistenciaDto
    }),
    _ts_metadata("design:type", typeof ResumenAsistenciaDto === "undefined" ? Object : ResumenAsistenciaDto)
], ResumenEstudianteSeccionDto.prototype, "clases", void 0);
let AsistenciaSeccionResponseDto = class AsistenciaSeccionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaSeccionResponseDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaSeccionResponseDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaSeccionResponseDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AsistenciaSeccionResponseDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AsistenciaSeccionResponseDto.prototype, "diasConClases", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            ResumenEstudianteSeccionDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AsistenciaSeccionResponseDto.prototype, "estudiantes", void 0);
let SeccionConsultableDto = class SeccionConsultableDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SeccionConsultableDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "5.° A"
    }),
    _ts_metadata("design:type", String)
], SeccionConsultableDto.prototype, "nombre", void 0);
let EstudianteVinculadoAsistenciaDto = class EstudianteVinculadoAsistenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteVinculadoAsistenciaDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteVinculadoAsistenciaDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EstudianteVinculadoAsistenciaDto.prototype, "seccion", void 0);

//# sourceMappingURL=asistencia-response.dto.js.map