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
    get AnioAcademicoResponseDto () {
        return AnioAcademicoResponseDto;
    },
    get BimestreResponseDto () {
        return BimestreResponseDto;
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
let BimestreResponseDto = class BimestreResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], BimestreResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], BimestreResponseDto.prototype, "numero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "I"
    }),
    _ts_metadata("design:type", String)
], BimestreResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-01"
    }),
    _ts_metadata("design:type", String)
], BimestreResponseDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-09"
    }),
    _ts_metadata("design:type", String)
], BimestreResponseDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "planificado",
            "en_curso",
            "cerrado"
        ]
    }),
    _ts_metadata("design:type", typeof _constants.EstadoBimestre === "undefined" ? Object : _constants.EstadoBimestre)
], BimestreResponseDto.prototype, "estado", void 0);
let AnioAcademicoResponseDto = class AnioAcademicoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AnioAcademicoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 2027
    }),
    _ts_metadata("design:type", Number)
], AnioAcademicoResponseDto.prototype, "anio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AnioAcademicoResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-01"
    }),
    _ts_metadata("design:type", String)
], AnioAcademicoResponseDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-12-19"
    }),
    _ts_metadata("design:type", String)
], AnioAcademicoResponseDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "planificado",
            "en_curso",
            "cerrado",
            "reabierto"
        ]
    }),
    _ts_metadata("design:type", typeof _constants.EstadoAnio === "undefined" ? Object : _constants.EstadoAnio)
], AnioAcademicoResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AnioAcademicoResponseDto.prototype, "reabiertoHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AnioAcademicoResponseDto.prototype, "motivoReapertura", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            BimestreResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AnioAcademicoResponseDto.prototype, "bimestres", void 0);

//# sourceMappingURL=anio-academico-response.dto.js.map