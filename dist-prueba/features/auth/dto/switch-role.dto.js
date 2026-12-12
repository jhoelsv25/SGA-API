"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SwitchRoleDto", {
    enumerable: true,
    get: function() {
        return SwitchRoleDto;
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
let SwitchRoleDto = class SwitchRoleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del rol al que se quiere cambiar; debe estar asignado al usuario",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "Seleccione un rol válido."
    }),
    _ts_metadata("design:type", String)
], SwitchRoleDto.prototype, "roleId", void 0);

//# sourceMappingURL=switch-role.dto.js.map