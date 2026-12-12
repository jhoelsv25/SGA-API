"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateVariableDto", {
    enumerable: true,
    get: function() {
        return UpdateVariableDto;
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
let UpdateVariableDto = class UpdateVariableDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nuevo valor de la variable en formato texto",
        example: "10"
    }),
    (0, _classvalidator.IsDefined)({
        message: "El valor es obligatorio."
    }),
    (0, _classvalidator.IsString)({
        message: "El valor debe ser una cadena de texto."
    }),
    _ts_metadata("design:type", String)
], UpdateVariableDto.prototype, "valor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo justificativo del cambio",
        example: "Acuerdo de dirección"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.ERROR_MESSAGES.MOTIVO_REQUERIDO
    }),
    (0, _classvalidator.IsString)({
        message: _constants.ERROR_MESSAGES.MOTIVO_REQUERIDO
    }),
    _ts_metadata("design:type", String)
], UpdateVariableDto.prototype, "motivoCambio", void 0);

//# sourceMappingURL=update-variable.dto.js.map