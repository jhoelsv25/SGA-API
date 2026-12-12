"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ResetPasswordDto", {
    enumerable: true,
    get: function() {
        return ResetPasswordDto;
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
let ResetPasswordDto = class ResetPasswordDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Contraseña definida manualmente. Si se omite, se genera una temporal. Debe cumplir la política (seguridad.longitud_minima_contrasena, letras y números).",
        example: "Clave2026"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "La contraseña debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(72, {
        message: "La contraseña no puede exceder 72 caracteres"
    }),
    _ts_metadata("design:type", String)
], ResetPasswordDto.prototype, "contrasena", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Si el usuario debe cambiar la contraseña al iniciar sesión (por defecto true)",
        default: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)({
        message: "debeCambiarContrasena debe ser verdadero o falso"
    }),
    _ts_metadata("design:type", Boolean)
], ResetPasswordDto.prototype, "debeCambiarContrasena", void 0);

//# sourceMappingURL=reset-password.dto.js.map