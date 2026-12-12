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
    get DocenteDashboardDataDto () {
        return DocenteDashboardDataDto;
    },
    get DocenteEstadoEntregasDto () {
        return DocenteEstadoEntregasDto;
    },
    get DocenteKpisDto () {
        return DocenteKpisDto;
    },
    get DocenteSesionHoyDto () {
        return DocenteSesionHoyDto;
    },
    get DocenteTareaResumenDto () {
        return DocenteTareaResumenDto;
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
let DocenteKpisDto = class DocenteKpisDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "misCursos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "misSecciones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "misEstudiantes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "sesionesHoyTotal", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "sesionesHoyCompletadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "tareasActivas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "entregasPendientesCalificar", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteKpisDto.prototype, "porcentajeAsistenciaPromedio", void 0);
let DocenteEstadoEntregasDto = class DocenteEstadoEntregasDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteEstadoEntregasDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteEstadoEntregasDto.prototype, "cantidad", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteEstadoEntregasDto.prototype, "fill", void 0);
let DocenteSesionHoyDto = class DocenteSesionHoyDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSesionHoyDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSesionHoyDto.prototype, "curso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSesionHoyDto.prototype, "seccion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSesionHoyDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], DocenteSesionHoyDto.prototype, "aula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSesionHoyDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSesionHoyDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteSesionHoyDto.prototype, "estado", void 0);
let DocenteTareaResumenDto = class DocenteTareaResumenDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteTareaResumenDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteTareaResumenDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteTareaResumenDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteTareaResumenDto.prototype, "curso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteTareaResumenDto.prototype, "seccion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DocenteTareaResumenDto.prototype, "fechaLimite", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteTareaResumenDto.prototype, "entregadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteTareaResumenDto.prototype, "calificadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DocenteTareaResumenDto.prototype, "totalAlumnos", void 0);
let DocenteDashboardDataDto = class DocenteDashboardDataDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: DocenteKpisDto
    }),
    _ts_metadata("design:type", typeof DocenteKpisDto === "undefined" ? Object : DocenteKpisDto)
], DocenteDashboardDataDto.prototype, "kpis", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DocenteEstadoEntregasDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DocenteDashboardDataDto.prototype, "graficoEntregas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DocenteSesionHoyDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DocenteDashboardDataDto.prototype, "sesionesHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DocenteTareaResumenDto
        ]
    }),
    _ts_metadata("design:type", Array)
], DocenteDashboardDataDto.prototype, "tareasPorCorregir", void 0);

//# sourceMappingURL=docente-dashboard.dto.js.map