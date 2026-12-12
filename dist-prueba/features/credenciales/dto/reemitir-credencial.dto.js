"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReemitirCredencialDto", {
    enumerable: true,
    get: function() {
        return ReemitirCredencialDto;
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
let ReemitirCredencialDto = class ReemitirCredencialDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la persona a quien se le anula y reemite la credencial",
        example: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID de persona debe ser un UUID válido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El ID de persona es obligatorio"
    }),
    _ts_metadata("design:type", String)
], ReemitirCredencialDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo de la anulación y reemisión de la credencial (ej. 'Pérdida de carné')",
        example: "Pérdida de carné escolar"
    }),
    (0, _classvalidator.IsString)({
        message: "El motivo debe ser una cadena de texto"
    }),
    (0, _classvalidator.MinLength)(3, {
        message: _constants.CREDENCIAL_MESSAGES.MOTIVO_REQUERIDO
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "El motivo no puede exceder los 255 caracteres"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.CREDENCIAL_MESSAGES.MOTIVO_REQUERIDO
    }),
    _ts_metadata("design:type", String)
], ReemitirCredencialDto.prototype, "motivo", void 0);

//# sourceMappingURL=reemitir-credencial.dto.js.map