"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ChangeUserRoleDto", {
    enumerable: true,
    get: function() {
        return ChangeUserRoleDto;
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
let ChangeUserRoleDto = class ChangeUserRoleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nuevo rol para la cuenta",
        example: "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del rol debe ser un UUID válido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El rol es obligatorio"
    }),
    _ts_metadata("design:type", String)
], ChangeUserRoleDto.prototype, "rolId", void 0);

//# sourceMappingURL=change-user-role.dto.js.map