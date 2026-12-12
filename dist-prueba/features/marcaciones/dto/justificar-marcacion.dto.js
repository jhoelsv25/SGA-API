"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "JustificarMarcacionDto", {
    enumerable: true,
    get: function() {
        return JustificarMarcacionDto;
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
let JustificarMarcacionDto = class JustificarMarcacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Cita médica con constancia"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_MARCACION.MOTIVO_JUSTIFICACION_REQUERIDO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_MARCACION.MOTIVO_JUSTIFICACION_REQUERIDO
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], JustificarMarcacionDto.prototype, "motivo", void 0);

//# sourceMappingURL=justificar-marcacion.dto.js.map