"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarcarKioskoDto", {
    enumerable: true,
    get: function() {
        return MarcarKioskoDto;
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
let MarcarKioskoDto = class MarcarKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código de la credencial (QR o escrito)",
        example: "CR-70123456"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    _ts_metadata("design:type", String)
], MarcarKioskoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "PIN de 4 dígitos o verificación del código de marcado. El estudiante marca sin él",
        example: "1234",
        required: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    (0, _classvalidator.Matches)(/^\S{1,4}$/, {
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    _ts_metadata("design:type", String)
], MarcarKioskoDto.prototype, "pin", void 0);

//# sourceMappingURL=marcar-kiosko.dto.js.map