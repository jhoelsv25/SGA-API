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
    get CalendarioConsultaResponseDto () {
        return CalendarioConsultaResponseDto;
    },
    get EventoCalendarioResponseDto () {
        return EventoCalendarioResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _constants = require("../constants");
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
let EventoCalendarioResponseDto = class EventoCalendarioResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EventoCalendarioResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EventoCalendarioResponseDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EventoCalendarioResponseDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EventoCalendarioResponseDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof _constants.TipoEvento === "undefined" ? Object : _constants.TipoEvento)
], EventoCalendarioResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-07-28"
    }),
    _ts_metadata("design:type", String)
], EventoCalendarioResponseDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-07-29"
    }),
    _ts_metadata("design:type", String)
], EventoCalendarioResponseDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], EventoCalendarioResponseDto.prototype, "suspendeClases", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], EventoCalendarioResponseDto.prototype, "personalLabora", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Presente cuando una suspensión eliminó o conservó sesiones ya generadas."
    }),
    _ts_metadata("design:type", String)
], EventoCalendarioResponseDto.prototype, "mensaje", void 0);
let CalendarioConsultaResponseDto = class CalendarioConsultaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], CalendarioConsultaResponseDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 2027
    }),
    _ts_metadata("design:type", Number)
], CalendarioConsultaResponseDto.prototype, "anio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-07-01"
    }),
    _ts_metadata("design:type", String)
], CalendarioConsultaResponseDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-07-31"
    }),
    _ts_metadata("design:type", String)
], CalendarioConsultaResponseDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EventoCalendarioResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], CalendarioConsultaResponseDto.prototype, "eventos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ],
        description: "Días del rango en los que no hay clases"
    }),
    _ts_metadata("design:type", Array)
], CalendarioConsultaResponseDto.prototype, "diasSinClases", void 0);

//# sourceMappingURL=evento-calendario-response.dto.js.map