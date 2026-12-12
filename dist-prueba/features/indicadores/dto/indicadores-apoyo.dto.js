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
    get EvolucionApoyoDto () {
        return EvolucionApoyoDto;
    },
    get FilaRankingApoyoDto () {
        return FilaRankingApoyoDto;
    },
    get FiltroApoyoQueryDto () {
        return FiltroApoyoQueryDto;
    },
    get IndicadoresApoyoResponseDto () {
        return IndicadoresApoyoResponseDto;
    },
    get JornadasEfectivasDto () {
        return JornadasEfectivasDto;
    },
    get MinutosFueraAulaDto () {
        return MinutosFueraAulaDto;
    },
    get MinutosPerdidosDto () {
        return MinutosPerdidosDto;
    },
    get PuntualidadDto () {
        return PuntualidadDto;
    },
    get ResumenApoyoDto () {
        return ResumenApoyoDto;
    },
    get TiempoResolucionDto () {
        return TiempoResolucionDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _constants = require("../constants");
const _filtroindicadoresquerydto = require("./filtro-indicadores-query.dto");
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
let FiltroApoyoQueryDto = class FiltroApoyoQueryDto extends _filtroindicadoresquerydto.FiltroIndicadoresQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.INDICADORES_APOYO,
        description: "Columna del ranking"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.INDICADORES_APOYO),
    _ts_metadata("design:type", typeof IndicadorApoyo === "undefined" ? Object : IndicadorApoyo)
], FiltroApoyoQueryDto.prototype, "ordenarPor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: [
            "asc",
            "desc"
        ],
        default: "desc"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        "asc",
        "desc"
    ]),
    _ts_metadata("design:type", String)
], FiltroApoyoQueryDto.prototype, "orden", void 0);
let JornadasEfectivasDto = class JornadasEfectivasDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], JornadasEfectivasDto.prototype, "sinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        description: "Porcentaje con 2 decimales"
    }),
    _ts_metadata("design:type", Object)
], JornadasEfectivasDto.prototype, "valor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], JornadasEfectivasDto.prototype, "minutosProgramados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], JornadasEfectivasDto.prototype, "minutosEfectivos", void 0);
let MinutosPerdidosDto = class MinutosPerdidosDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], MinutosPerdidosDto.prototype, "sinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MinutosPerdidosDto.prototype, "total", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        description: "Promedio por sesión ejecutada, 2 decimales"
    }),
    _ts_metadata("design:type", Object)
], MinutosPerdidosDto.prototype, "promedioPorSesion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MinutosPerdidosDto.prototype, "sesionesEjecutadas", void 0);
let PuntualidadDto = class PuntualidadDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], PuntualidadDto.prototype, "sinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        description: "Porcentaje con 2 decimales"
    }),
    _ts_metadata("design:type", Object)
], PuntualidadDto.prototype, "valor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PuntualidadDto.prototype, "puntuales", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PuntualidadDto.prototype, "sesionesConIngreso", void 0);
let MinutosFueraAulaDto = class MinutosFueraAulaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], MinutosFueraAulaDto.prototype, "sinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MinutosFueraAulaDto.prototype, "minutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MinutosFueraAulaDto.prototype, "supervisiones", void 0);
let TiempoResolucionDto = class TiempoResolucionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], TiempoResolucionDto.prototype, "sinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        description: "Días calendario, 1 decimal"
    }),
    _ts_metadata("design:type", Object)
], TiempoResolucionDto.prototype, "promedioDias", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], TiempoResolucionDto.prototype, "resueltas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], TiempoResolucionDto.prototype, "vencidas", void 0);
let ResumenApoyoDto = class ResumenApoyoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: JornadasEfectivasDto
    }),
    _ts_metadata("design:type", typeof JornadasEfectivasDto === "undefined" ? Object : JornadasEfectivasDto)
], ResumenApoyoDto.prototype, "jornadasEfectivas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: MinutosPerdidosDto
    }),
    _ts_metadata("design:type", typeof MinutosPerdidosDto === "undefined" ? Object : MinutosPerdidosDto)
], ResumenApoyoDto.prototype, "minutosPerdidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: PuntualidadDto
    }),
    _ts_metadata("design:type", typeof PuntualidadDto === "undefined" ? Object : PuntualidadDto)
], ResumenApoyoDto.prototype, "puntualidad", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: MinutosFueraAulaDto
    }),
    _ts_metadata("design:type", typeof MinutosFueraAulaDto === "undefined" ? Object : MinutosFueraAulaDto)
], ResumenApoyoDto.prototype, "minutosFueraAula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: TiempoResolucionDto
    }),
    _ts_metadata("design:type", typeof TiempoResolucionDto === "undefined" ? Object : TiempoResolucionDto)
], ResumenApoyoDto.prototype, "tiempoResolucion", void 0);
let FilaRankingApoyoDto = class FilaRankingApoyoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], FilaRankingApoyoDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], FilaRankingApoyoDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenApoyoDto
    }),
    _ts_metadata("design:type", typeof ResumenApoyoDto === "undefined" ? Object : ResumenApoyoDto)
], FilaRankingApoyoDto.prototype, "resumen", void 0);
let EvolucionApoyoDto = class EvolucionApoyoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EvolucionApoyoDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EvolucionApoyoDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], EvolucionApoyoDto.prototype, "enCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EvolucionApoyoDto.prototype, "mensajeEnCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenApoyoDto
    }),
    _ts_metadata("design:type", typeof ResumenApoyoDto === "undefined" ? Object : ResumenApoyoDto)
], EvolucionApoyoDto.prototype, "resumen", void 0);
let IndicadoresApoyoResponseDto = class IndicadoresApoyoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Indicadores de apoyo"
    }),
    _ts_metadata("design:type", String)
], IndicadoresApoyoResponseDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Indicadores de apoyo: informativos, no forman parte de los indicadores de la tesis."
    }),
    _ts_metadata("design:type", String)
], IndicadoresApoyoResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Sin datos"
    }),
    _ts_metadata("design:type", String)
], IndicadoresApoyoResponseDto.prototype, "etiquetaSinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresApoyoResponseDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresApoyoResponseDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], IndicadoresApoyoResponseDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], IndicadoresApoyoResponseDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "El rango incluye el día de hoy, que aún no se cierra"
    }),
    _ts_metadata("design:type", Boolean)
], IndicadoresApoyoResponseDto.prototype, "enCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadoresApoyoResponseDto.prototype, "mensajeEnCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ResumenApoyoDto
    }),
    _ts_metadata("design:type", typeof ResumenApoyoDto === "undefined" ? Object : ResumenApoyoDto)
], IndicadoresApoyoResponseDto.prototype, "resumen", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            FilaRankingApoyoDto
        ],
        nullable: true,
        description: "Solo Director y Subdirector; el docente no recibe ranking"
    }),
    _ts_metadata("design:type", Object)
], IndicadoresApoyoResponseDto.prototype, "ranking", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EvolucionApoyoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], IndicadoresApoyoResponseDto.prototype, "evolucion", void 0);

//# sourceMappingURL=indicadores-apoyo.dto.js.map