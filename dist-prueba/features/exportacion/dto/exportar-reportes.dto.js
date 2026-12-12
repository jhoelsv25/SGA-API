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
    get ExportarAsistenciaPersonalQueryDto () {
        return ExportarAsistenciaPersonalQueryDto;
    },
    get ExportarAsistenciaSeccionQueryDto () {
        return ExportarAsistenciaSeccionQueryDto;
    },
    get ExportarHorariosQueryDto () {
        return ExportarHorariosQueryDto;
    },
    get ExportarLibretasQueryDto () {
        return ExportarLibretasQueryDto;
    },
    get ExportarMarcacionesQueryDto () {
        return ExportarMarcacionesQueryDto;
    },
    get TIPOS_PERSONAL_ASISTENCIA () {
        return TIPOS_PERSONAL_ASISTENCIA;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _constants = require("../../marcaciones/constants");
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
let ExportarMarcacionesQueryDto = class ExportarMarcacionesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del período académico (bimestre). Si se indica, usa automáticamente sus fechas de inicio y fin."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de período inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarMarcacionesQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de inicio (AAAA-MM-DD). Opcional si se indica periodoId.",
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de inicio debe tener formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ExportarMarcacionesQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de fin (AAAA-MM-DD). Opcional si se indica periodoId.",
        example: "2026-05-15"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de fin debe tener formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ExportarMarcacionesQueryDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Sección (solo estudiantes matriculados en ella)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarMarcacionesQueryDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por persona específica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de persona inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarMarcacionesQueryDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.TIPOS_PERSONA_MARCACION
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.TIPOS_PERSONA_MARCACION),
    _ts_metadata("design:type", typeof TipoPersonaMarcacion === "undefined" ? Object : TipoPersonaMarcacion)
], ExportarMarcacionesQueryDto.prototype, "tipoPersona", void 0);
let ExportarLibretasQueryDto = class ExportarLibretasQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del período académico (bimestre)"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de período inválido."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El período (bimestre) es obligatorio."
    }),
    _ts_metadata("design:type", String)
], ExportarLibretasQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por grado (todas sus secciones)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de grado inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarLibretasQueryDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar a una sección específica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarLibretasQueryDto.prototype, "seccionId", void 0);
let ExportarAsistenciaSeccionQueryDto = class ExportarAsistenciaSeccionQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar a una sección específica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaSeccionQueryDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por grado (todas las secciones del grado)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de grado inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaSeccionQueryDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del período (bimestre). Si se envía, resuelve desde y hasta automáticamente."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de período inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaSeccionQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de inicio debe tener formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaSeccionQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-05-15"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de fin debe tener formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaSeccionQueryDto.prototype, "hasta", void 0);
const TIPOS_PERSONAL_ASISTENCIA = [
    "docentes",
    "administrativos"
];
let ExportarAsistenciaPersonalQueryDto = class ExportarAsistenciaPersonalQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del período (bimestre). Si se envía, resuelve las fechas desde/hasta automáticamente."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de período inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaPersonalQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de inicio debe tener formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaPersonalQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-05-15"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de fin debe tener formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ExportarAsistenciaPersonalQueryDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: TIPOS_PERSONAL_ASISTENCIA,
        description: "Filtrar a solo docentes o solo administrativos. Si se omite incluye ambos."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(TIPOS_PERSONAL_ASISTENCIA, {
        message: "Tipo de personal inválido (use docentes o administrativos)."
    }),
    _ts_metadata("design:type", typeof TipoPersonalAsistencia === "undefined" ? Object : TipoPersonalAsistencia)
], ExportarAsistenciaPersonalQueryDto.prototype, "tipoPersona", void 0);
let ExportarHorariosQueryDto = class ExportarHorariosQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por grado (todas sus secciones)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de grado inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarHorariosQueryDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar a una sección específica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido."
    }),
    _ts_metadata("design:type", String)
], ExportarHorariosQueryDto.prototype, "seccionId", void 0);

//# sourceMappingURL=exportar-reportes.dto.js.map