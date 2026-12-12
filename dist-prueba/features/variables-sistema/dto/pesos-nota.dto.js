"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PesosNotaDto", {
    enumerable: true,
    get: function() {
        return PesosNotaDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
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
const PESO = {
    message: _constants.ERROR_MESSAGES.PESO_FUERA_DE_RANGO
};
let PesosNotaDto = class PesosNotaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 40
    }),
    (0, _classvalidator.IsNumber)({}, PESO),
    (0, _classvalidator.Min)(0, PESO),
    (0, _classvalidator.Max)(100, PESO),
    _ts_metadata("design:type", Number)
], PesosNotaDto.prototype, "examen", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    (0, _classvalidator.IsNumber)({}, PESO),
    (0, _classvalidator.Min)(0, PESO),
    (0, _classvalidator.Max)(100, PESO),
    _ts_metadata("design:type", Number)
], PesosNotaDto.prototype, "cuestionario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    (0, _classvalidator.IsNumber)({}, PESO),
    (0, _classvalidator.Min)(0, PESO),
    (0, _classvalidator.Max)(100, PESO),
    _ts_metadata("design:type", Number)
], PesosNotaDto.prototype, "trabajo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    (0, _classvalidator.IsNumber)({}, PESO),
    (0, _classvalidator.Min)(0, PESO),
    (0, _classvalidator.Max)(100, PESO),
    _ts_metadata("design:type", Number)
], PesosNotaDto.prototype, "proyecto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo del cambio",
        example: "Acuerdo de dirección"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.ERROR_MESSAGES.MOTIVO_REQUERIDO
    }),
    (0, _classvalidator.IsString)({
        message: _constants.ERROR_MESSAGES.MOTIVO_REQUERIDO
    }),
    _ts_metadata("design:type", String)
], PesosNotaDto.prototype, "motivoCambio", void 0);

//# sourceMappingURL=pesos-nota.dto.js.map