"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LoginDto", {
    enumerable: true,
    get: function() {
        return LoginDto;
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
let LoginDto = class LoginDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de usuario o documento de identidad para ingresar",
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
], LoginDto.prototype, "username", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Contraseña de acceso del usuario",
        example: "Admin123!"
    }),
    (0, _classvalidator.IsString)({
        message: "La contraseña debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La contraseña es obligatoria"
    }),
    _ts_metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Recordar sesión por tiempo prolongado (30 días en lugar de 1 día)",
        example: false,
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)({
        message: "rememberMe debe ser un valor booleano"
    }),
    _ts_metadata("design:type", Boolean)
], LoginDto.prototype, "rememberMe", void 0);

//# sourceMappingURL=login.dto.js.map