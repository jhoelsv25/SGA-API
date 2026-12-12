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
    get SolicitarReporteDto () {
        return SolicitarReporteDto;
    },
    get TrabajoReporteResponseDto () {
        return TrabajoReporteResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _constants = require("../../marcaciones/constants");
const _constants1 = require("../../personas/constants");
const _constants2 = require("../constants");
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
let SolicitarReporteDto = class SolicitarReporteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants2.TIPOS_REPORTE_COLA,
        example: "asistencia-seccion"
    }),
    (0, _classvalidator.IsIn)(_constants2.TIPOS_REPORTE_COLA, {
        message: "Tipo de reporte no soportado."
    }),
    _ts_metadata("design:type", typeof TipoReporteCola === "undefined" ? Object : TipoReporteCola)
], SolicitarReporteDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del año académico (si se omite usa el del header)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de año académico inválido."
    }),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del período académico (bimestre)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de período inválido."
    }),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del grado"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de grado inválido."
    }),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID de la sección"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido."
    }),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Estado de matrícula o entidad"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Tipo de matrícula (nuevo, continuador, traslado)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "tipoMatricula", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.TIPOS_PERSONA_MARCACION
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.TIPOS_PERSONA_MARCACION),
    _ts_metadata("design:type", typeof TipoPersonaMarcacion === "undefined" ? Object : TipoPersonaMarcacion)
], SolicitarReporteDto.prototype, "tipoPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "Formato de fecha desde inválido (AAAA-MM-DD)."
    }),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-05-15"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "Formato de fecha hasta inválido (AAAA-MM-DD)."
    }),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], SolicitarReporteDto.prototype, "search", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants1.TIPOS_DOCUMENTO
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants1.TIPOS_DOCUMENTO),
    _ts_metadata("design:type", typeof TipoDocumento === "undefined" ? Object : TipoDocumento)
], SolicitarReporteDto.prototype, "tipoDocumento", void 0);
let TrabajoReporteResponseDto = class TrabajoReporteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "42"
    }),
    _ts_metadata("design:type", String)
], TrabajoReporteResponseDto.prototype, "jobId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants2.TIPOS_REPORTE_COLA
    }),
    _ts_metadata("design:type", typeof TipoReporteCola === "undefined" ? Object : TipoReporteCola)
], TrabajoReporteResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Asistencia Consolidada por Sección"
    }),
    _ts_metadata("design:type", String)
], TrabajoReporteResponseDto.prototype, "etiqueta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "encolado",
            "procesando",
            "completado",
            "fallido"
        ]
    }),
    _ts_metadata("design:type", typeof EstadoTrabajoReporte === "undefined" ? Object : EstadoTrabajoReporte)
], TrabajoReporteResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 100
    }),
    _ts_metadata("design:type", Number)
], TrabajoReporteResponseDto.prototype, "progreso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Reporte listo para descargar"
    }),
    _ts_metadata("design:type", String)
], TrabajoReporteResponseDto.prototype, "mensajeEstado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TrabajoReporteResponseDto.prototype, "nombreArchivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TrabajoReporteResponseDto.prototype, "tamanoBytes", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TrabajoReporteResponseDto.prototype, "totalFilas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], TrabajoReporteResponseDto.prototype, "disponibleDescarga", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], TrabajoReporteResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TrabajoReporteResponseDto.prototype, "finalizadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TrabajoReporteResponseDto.prototype, "error", void 0);

//# sourceMappingURL=reportes-cola.dto.js.map