"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateUsernameDto", {
    enumerable: true,
    get: function() {
        return UpdateUsernameDto;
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
let UpdateUsernameDto = class UpdateUsernameDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nuevo nombre de usuario único",
        example: "jdoe2026",
        minLength: 3,
        maxLength: 50
    }),
    (0, _classvalidator.IsString)({
        message: "El nombre de usuario debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre de usuario es obligatorio"
    }),
    (0, _classvalidator.MinLength)(3, {
        message: "El nombre de usuario debe tener al menos 3 caracteres"
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El nombre de usuario no puede exceder 50 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateUsernameDto.prototype, "nombreUsuario", void 0);

//# sourceMappingURL=update-username.dto.js.map