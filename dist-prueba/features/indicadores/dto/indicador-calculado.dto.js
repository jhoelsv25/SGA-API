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
    get DesgloseCspDto () {
        return DesgloseCspDto;
    },
    get DesgloseIgmDto () {
        return DesgloseIgmDto;
    },
    get DesgloseIsaDto () {
        return DesgloseIsaDto;
    },
    get IndicadorCalculadoDto () {
        return IndicadorCalculadoDto;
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
let DesgloseCspDto = class DesgloseCspDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1200
    }),
    _ts_metadata("design:type", Number)
], DesgloseCspDto.prototype, "planificadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1080
    }),
    _ts_metadata("design:type", Number)
], DesgloseCspDto.prototype, "cumplidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 60
    }),
    _ts_metadata("design:type", Number)
], DesgloseCspDto.prototype, "parciales", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 40
    }),
    _ts_metadata("design:type", Number)
], DesgloseCspDto.prototype, "noCumplidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], DesgloseCspDto.prototype, "justificadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1180,
        description: "Denominador efectivo (planificadas - justificadas)"
    }),
    _ts_metadata("design:type", Number)
], DesgloseCspDto.prototype, "denominadorEfectivo", void 0);
let DesgloseIsaDto = class DesgloseIsaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 168
    }),
    _ts_metadata("design:type", Number)
], DesgloseIsaDto.prototype, "programadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 160
    }),
    _ts_metadata("design:type", Number)
], DesgloseIsaDto.prototype, "publicadasATiempo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 5
    }),
    _ts_metadata("design:type", Number)
], DesgloseIsaDto.prototype, "publicadasFueraDePlazo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 3
    }),
    _ts_metadata("design:type", Number)
], DesgloseIsaDto.prototype, "pendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 142
    }),
    _ts_metadata("design:type", Number)
], DesgloseIsaDto.prototype, "vistasPorFamilia", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 84.52,
        description: "% de libretas vistas sobre las programadas"
    }),
    _ts_metadata("design:type", Number)
], DesgloseIsaDto.prototype, "porcentajeVistasFamilia", void 0);
let DesgloseIgmDto = class DesgloseIgmDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 250
    }),
    _ts_metadata("design:type", Number)
], DesgloseIgmDto.prototype, "planificados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 220
    }),
    _ts_metadata("design:type", Number)
], DesgloseIgmDto.prototype, "publicadosATiempo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], DesgloseIgmDto.prototype, "publicadosFueraDePlazo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 10
    }),
    _ts_metadata("design:type", Number)
], DesgloseIgmDto.prototype, "pendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 30,
        description: "Materiales extra que no entran al cálculo"
    }),
    _ts_metadata("design:type", Number)
], DesgloseIgmDto.prototype, "extras", void 0);
let IndicadorCalculadoDto = class IndicadorCalculadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CSP"
    }),
    _ts_metadata("design:type", typeof Indicador === "undefined" ? Object : Indicador)
], IndicadorCalculadoDto.prototype, "indicador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Cumplimiento de sesiones planificadas"
    }),
    _ts_metadata("design:type", String)
], IndicadorCalculadoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Prácticas pedagógicas"
    }),
    _ts_metadata("design:type", String)
], IndicadorCalculadoDto.prototype, "dimension", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "(cumplidas + parciales) ÷ (planificadas − justificadas) × 100"
    }),
    _ts_metadata("design:type", String)
], IndicadorCalculadoDto.prototype, "formula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1140
    }),
    _ts_metadata("design:type", Number)
], IndicadorCalculadoDto.prototype, "numerador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1180
    }),
    _ts_metadata("design:type", Number)
], IndicadorCalculadoDto.prototype, "denominador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 96.61,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], IndicadorCalculadoDto.prototype, "porcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "96.61 %"
    }),
    _ts_metadata("design:type", String)
], IndicadorCalculadoDto.prototype, "porcentajeTexto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], IndicadorCalculadoDto.prototype, "enCurso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], IndicadorCalculadoDto.prototype, "sinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "No hay datos para el periodo y los filtros elegidos.",
        required: false
    }),
    _ts_metadata("design:type", String)
], IndicadorCalculadoDto.prototype, "mensajeSinDatos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof TDesglose === "undefined" ? Object : TDesglose)
], IndicadorCalculadoDto.prototype, "desglose", void 0);

//# sourceMappingURL=indicador-calculado.dto.js.map