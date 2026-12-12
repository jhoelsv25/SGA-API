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
    get EstudianteAsociadoDto () {
        return EstudianteAsociadoDto;
    },
    get EstudianteDashboardDataDto () {
        return EstudianteDashboardDataDto;
    },
    get EstudianteHorarioClaseDto () {
        return EstudianteHorarioClaseDto;
    },
    get EstudianteKpisDto () {
        return EstudianteKpisDto;
    },
    get EstudianteResumenTareasGraficoDto () {
        return EstudianteResumenTareasGraficoDto;
    },
    get EstudianteTareaProximaDto () {
        return EstudianteTareaProximaDto;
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
let EstudianteKpisDto = class EstudianteKpisDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "porcentajeAsistencia", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "presentes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "tardanzas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "faltas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "justificadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "cursosInscritos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "tareasPendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteKpisDto.prototype, "tareasEntregadas", void 0);
let EstudianteTareaProximaDto = class EstudianteTareaProximaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteTareaProximaDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteTareaProximaDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteTareaProximaDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteTareaProximaDto.prototype, "curso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteTareaProximaDto.prototype, "fechaLimite", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteTareaProximaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteTareaProximaDto.prototype, "puntajeMaximo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteTareaProximaDto.prototype, "estadoEntrega", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], EstudianteTareaProximaDto.prototype, "nota", void 0);
let EstudianteHorarioClaseDto = class EstudianteHorarioClaseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteHorarioClaseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteHorarioClaseDto.prototype, "curso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], EstudianteHorarioClaseDto.prototype, "docente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], EstudianteHorarioClaseDto.prototype, "aula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteHorarioClaseDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteHorarioClaseDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteHorarioClaseDto.prototype, "estado", void 0);
let EstudianteResumenTareasGraficoDto = class EstudianteResumenTareasGraficoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteResumenTareasGraficoDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], EstudianteResumenTareasGraficoDto.prototype, "cantidad", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteResumenTareasGraficoDto.prototype, "fill", void 0);
let EstudianteAsociadoDto = class EstudianteAsociadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteAsociadoDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteAsociadoDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteAsociadoDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EstudianteAsociadoDto.prototype, "seccion", void 0);
let EstudianteDashboardDataDto = class EstudianteDashboardDataDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: EstudianteKpisDto
    }),
    _ts_metadata("design:type", typeof EstudianteKpisDto === "undefined" ? Object : EstudianteKpisDto)
], EstudianteDashboardDataDto.prototype, "kpis", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EstudianteResumenTareasGraficoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EstudianteDashboardDataDto.prototype, "graficoTareas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EstudianteTareaProximaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EstudianteDashboardDataDto.prototype, "proximasTareas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EstudianteHorarioClaseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EstudianteDashboardDataDto.prototype, "horarioHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            EstudianteAsociadoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EstudianteDashboardDataDto.prototype, "estudiantesAsociados", void 0);

//# sourceMappingURL=estudiante-dashboard.dto.js.map