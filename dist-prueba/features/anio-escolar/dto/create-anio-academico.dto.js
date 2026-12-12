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
    get BimestreFechaDto () {
        return BimestreFechaDto;
    },
    get CreateAnioAcademicoDto () {
        return CreateAnioAcademicoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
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
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const FECHA_INVALIDA = "Indique una fecha válida (AAAA-MM-DD).";
let BimestreFechaDto = class BimestreFechaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número de bimestre, del I al IV",
        example: 1,
        minimum: 1,
        maximum: 4
    }),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(4),
    _ts_metadata("design:type", Number)
], BimestreFechaDto.prototype, "numero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-01"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], BimestreFechaDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-09"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], BimestreFechaDto.prototype, "fechaFin", void 0);
let CreateAnioAcademicoDto = class CreateAnioAcademicoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 2027
    }),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(2000),
    (0, _classvalidator.Max)(2100),
    _ts_metadata("design:type", Number)
], CreateAnioAcademicoDto.prototype, "anio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Denominación oficial, por ejemplo «Año del…»",
        maxLength: 150
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], CreateAnioAcademicoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-01"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], CreateAnioAcademicoDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-12-19"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], CreateAnioAcademicoDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            BimestreFechaDto
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(4),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>BimestreFechaDto),
    _ts_metadata("design:type", Array)
], CreateAnioAcademicoDto.prototype, "bimestres", void 0);

//# sourceMappingURL=create-anio-academico.dto.js.map