"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CambiarPinDto", {
    enumerable: true,
    get: function() {
        return CambiarPinDto;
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
let CambiarPinDto = class CambiarPinDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "PIN actual de 4 dígitos para verificación (opcional si es administrador)",
        example: "1234"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El PIN actual debe ser una cadena de texto"
    }),
    (0, _classvalidator.Matches)(/^[0-9]{4}$/, {
        message: _constants.CREDENCIAL_MESSAGES.PIN_INVALIDO
    }),
    _ts_metadata("design:type", String)
], CambiarPinDto.prototype, "pinActual", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nuevo PIN numérico de 4 dígitos",
        example: "5678"
    }),
    (0, _classvalidator.IsString)({
        message: "El nuevo PIN debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nuevo PIN es obligatorio"
    }),
    (0, _classvalidator.Matches)(/^[0-9]{4}$/, {
        message: _constants.CREDENCIAL_MESSAGES.PIN_INVALIDO
    }),
    _ts_metadata("design:type", String)
], CambiarPinDto.prototype, "nuevoPin", void 0);

//# sourceMappingURL=cambiar-pin.dto.js.map