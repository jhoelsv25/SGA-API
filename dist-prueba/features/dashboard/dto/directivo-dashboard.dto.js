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
    get DirectivoAlertaDiaDto () {
        return DirectivoAlertaDiaDto;
    },
    get DirectivoDashboardDataDto () {
        return DirectivoDashboardDataDto;
    },
    get DirectivoDistribucionGradosDto () {
        return DirectivoDistribucionGradosDto;
    },
    get DirectivoGraficoAsistenciaDto () {
        return DirectivoGraficoAsistenciaDto;
    },
    get DirectivoKpisDto () {
        return DirectivoKpisDto;
    },
    get DocenteSemaforoItemDto () {
        return DocenteSemaforoItemDto;
    },
    get IndicadorTesisItemDto () {
        return IndicadorTesisItemDto;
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
let DirectivoKpisDto = class DirectivoKpisDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoKpisDto.prototype, "totalMatriculados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoKpisDto.prototype, "totalDocentes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoKpisDto.prototype, "totalSecciones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoKpisDto.prototype, "porcentajeAsistencia", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Object)
], DirectivoKpisDto.prototype, "asistenciaHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Object)
], DirectivoKpisDto.prototype, "aulaVirtual", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Object)
], DirectivoKpisDto.prototype, "sesionesHoy", void 0);
let DirectivoGraficoAsistenciaDto = class DirectivoGraficoAsistenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DirectivoGraficoAsistenciaDto.prototype, "etiqueta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoGraficoAsistenciaDto.prototype, "porcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoGraficoAsistenciaDto.prototype, "presentes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoGraficoAsistenciaDto.prototype, "tardanzas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoGraficoAsistenciaDto.prototype, "faltas", void 0);
let DirectivoDistribucionGradosDto = class DirectivoDistribucionGradosDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DirectivoDistribucionGradosDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoDistribucionGradosDto.prototype, "matriculados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DirectivoDistribucionGradosDto.prototype, "porcentaje", void 0);
let IndicadorTesisItemDto = class IndicadorTesisItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], IndicadorTesisItemDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], IndicadorTesisItemDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], IndicadorTesisItemDto.prototype, "porcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], IndicadorTesisItemDto.prototype, "pretestPorcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], IndicadorTesisItemDto.prototype, "variacionPuntos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], IndicadorTesisItemDto.prototype, "estado", void 0);
let DirectivoAlertaDiaDto = class DirectivoAlertaDiaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DirectivoAlertaDiaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DirectivoAlertaDiaDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DirectivoAlertaDiaDto.prototype, "detalle", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DirectivoAlertaDiaDto.prototype, "enlace", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "info",
            "warning",
            "danger"
        ]
    }),
    _ts_metadata("design:type", String)
], DirectivoAlertaDiaDto.prototype, "nivel", void 0);
let DocenteSemaforoItemDto = class DocenteSemaforoItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSemaforoItemDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSemaforoItemDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteSemaforoItemDto.prototype, "porcentajeCumplimiento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "verde",
            "amarillo",
            "rojo"
        ]
    }),
    _ts_metadata("design:type", String)
], DocenteSemaforoItemDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteSemaforoItemDto.prototype, "sesionesRegistradas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteSemaforoItemDto.prototype, "totalSesiones", void 0);
let DirectivoDashboardDataDto = class DirectivoDashboardDataDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: DirectivoKpisDto
    }),
    _ts_metadata("design:type", typeof DirectivoKpisDto === "undefined" ? Object : DirectivoKpisDto)
], DirectivoDashboardDataDto.prototype, "kpis", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DirectivoGraficoAsistenciaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DirectivoDashboardDataDto.prototype, "graficoAsistencia", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DirectivoDistribucionGradosDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DirectivoDashboardDataDto.prototype, "distribucionGrados", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            IndicadorTesisItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DirectivoDashboardDataDto.prototype, "indicadoresTesis", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            DirectivoAlertaDiaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DirectivoDashboardDataDto.prototype, "alertasDelDia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            DocenteSemaforoItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DirectivoDashboardDataDto.prototype, "docentesSemaforo", void 0);

//# sourceMappingURL=directivo-dashboard.dto.js.map