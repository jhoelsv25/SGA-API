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
    get IndicadoresBimestreActualDto () {
        return IndicadoresBimestreActualDto;
    },
    get PanelGeneralResponseDto () {
        return PanelGeneralResponseDto;
    },
    get ResumenAsistenciaHoyDto () {
        return ResumenAsistenciaHoyDto;
    },
    get ResumenLibretasPendientesDto () {
        return ResumenLibretasPendientesDto;
    },
    get ResumenSesionesHoyDto () {
        return ResumenSesionesHoyDto;
    },
    get ResumenTardanzasHoyDto () {
        return ResumenTardanzasHoyDto;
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
let ResumenAsistenciaHoyDto = class ResumenAsistenciaHoyDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 350
    }),
    _ts_metadata("design:type", Number)
], ResumenAsistenciaHoyDto.prototype, "totalEstudiantesMatriculados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 336
    }),
    _ts_metadata("design:type", Number)
], ResumenAsistenciaHoyDto.prototype, "estudiantesConIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 96.0
    }),
    _ts_metadata("design:type", Number)
], ResumenAsistenciaHoyDto.prototype, "porcentajeAsistencia", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "96.00 %"
    }),
    _ts_metadata("design:type", String)
], ResumenAsistenciaHoyDto.prototype, "porcentajeAsistenciaTexto", void 0);
let ResumenTardanzasHoyDto = class ResumenTardanzasHoyDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 14
    }),
    _ts_metadata("design:type", Number)
], ResumenTardanzasHoyDto.prototype, "totalTardanzas", void 0);
let ResumenSesionesHoyDto = class ResumenSesionesHoyDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 28
    }),
    _ts_metadata("design:type", Number)
], ResumenSesionesHoyDto.prototype, "totalSesiones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], ResumenSesionesHoyDto.prototype, "cumplidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 4
    }),
    _ts_metadata("design:type", Number)
], ResumenSesionesHoyDto.prototype, "enCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 2
    }),
    _ts_metadata("design:type", Number)
], ResumenSesionesHoyDto.prototype, "pendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], ResumenSesionesHoyDto.prototype, "noCumplidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], ResumenSesionesHoyDto.prototype, "justificadas", void 0);
let ResumenLibretasPendientesDto = class ResumenLibretasPendientesDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 8
    }),
    _ts_metadata("design:type", Number)
], ResumenLibretasPendientesDto.prototype, "totalPendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 3,
        description: "Con fecha límite anterior a hoy"
    }),
    _ts_metadata("design:type", Number)
], ResumenLibretasPendientesDto.prototype, "vencidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 5,
        description: "Con fecha límite hoy o futura"
    }),
    _ts_metadata("design:type", Number)
], ResumenLibretasPendientesDto.prototype, "porVencer", void 0);
let IndicadoresBimestreActualDto = class IndicadoresBimestreActualDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresBimestreActualDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresBimestreActualDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], IndicadoresBimestreActualDto.prototype, "enCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 96.61,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresBimestreActualDto.prototype, "cspPorcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 95.24,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresBimestreActualDto.prototype, "isaPorcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 88.0,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresBimestreActualDto.prototype, "igmPorcentaje", void 0);
let PanelGeneralResponseDto = class PanelGeneralResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-16"
    }),
    _ts_metadata("design:type", String)
], PanelGeneralResponseDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenAsistenciaHoyDto
    }),
    _ts_metadata("design:type", typeof ResumenAsistenciaHoyDto === "undefined" ? Object : ResumenAsistenciaHoyDto)
], PanelGeneralResponseDto.prototype, "asistenciaHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenTardanzasHoyDto
    }),
    _ts_metadata("design:type", typeof ResumenTardanzasHoyDto === "undefined" ? Object : ResumenTardanzasHoyDto)
], PanelGeneralResponseDto.prototype, "tardanzasHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenSesionesHoyDto
    }),
    _ts_metadata("design:type", typeof ResumenSesionesHoyDto === "undefined" ? Object : ResumenSesionesHoyDto)
], PanelGeneralResponseDto.prototype, "sesionesHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenLibretasPendientesDto
    }),
    _ts_metadata("design:type", typeof ResumenLibretasPendientesDto === "undefined" ? Object : ResumenLibretasPendientesDto)
], PanelGeneralResponseDto.prototype, "libretasPendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: IndicadoresBimestreActualDto
    }),
    _ts_metadata("design:type", typeof IndicadoresBimestreActualDto === "undefined" ? Object : IndicadoresBimestreActualDto)
], PanelGeneralResponseDto.prototype, "indicadoresBimestreActual", void 0);

//# sourceMappingURL=panel-general-response.dto.js.map