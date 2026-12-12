"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateAnioAcademicoDto", {
    enumerable: true,
    get: function() {
        return UpdateAnioAcademicoDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let UpdateAnioAcademicoDto = class UpdateAnioAcademicoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 150
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], UpdateAnioAcademicoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], UpdateAnioAcademicoDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-12-19"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], UpdateAnioAcademicoDto.prototype, "fechaFin", void 0);

//# sourceMappingURL=update-anio-academico.dto.js.map