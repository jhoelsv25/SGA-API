"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ChangePasswordDto", {
    enumerable: true,
    get: function() {
        return ChangePasswordDto;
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
let ChangePasswordDto = class ChangePasswordDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Contraseña actual del usuario",
        example: "Admin123!"
    }),
    (0, _classvalidator.IsString)({
        message: "La contraseña actual debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La contraseña actual es obligatoria"
    }),
    _ts_metadata("design:type", String)
], ChangePasswordDto.prototype, "currentPassword", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nueva contraseña con letras y números. La longitud mínima es configurable (variable seguridad.longitud_minima_contrasena, por defecto 8); se valida en el servicio.",
        example: "NuevaClave2026!"
    }),
    (0, _classvalidator.IsString)({
        message: "La nueva contraseña debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La nueva contraseña es obligatoria"
    }),
    _ts_metadata("design:type", String)
], ChangePasswordDto.prototype, "newPassword", void 0);

//# sourceMappingURL=change-password.dto.js.map