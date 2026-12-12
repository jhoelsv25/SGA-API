"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ForgotPasswordDto", {
    enumerable: true,
    get: function() {
        return ForgotPasswordDto;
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
let ForgotPasswordDto = class ForgotPasswordDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de usuario registrado en el sistema",
        example: "admin"
    }),
    (0, _classvalidator.IsString)({
        message: "El nombre de usuario debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre de usuario es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El nombre de usuario no puede exceder 50 caracteres"
    }),
    _ts_metadata("design:type", String)
], ForgotPasswordDto.prototype, "username", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de nacimiento del usuario registrada en su ficha (formato YYYY-MM-DD)",
        example: "1990-05-15"
    }),
    (0, _classvalidator.IsString)({
        message: "La fecha de nacimiento debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La fecha de nacimiento es obligatoria"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de nacimiento debe cumplir el formato YYYY-MM-DD"
    }),
    _ts_metadata("design:type", String)
], ForgotPasswordDto.prototype, "birthdate", void 0);

//# sourceMappingURL=forgot-password.dto.js.map