"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImpersonateDto", {
    enumerable: true,
    get: function() {
        return ImpersonateDto;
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
let ImpersonateDto = class ImpersonateDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
        description: "UUID del usuario destino a simular"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El usuario es requerido."
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El usuario debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], ImpersonateDto.prototype, "userId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e",
        description: "UUID del rol específico del usuario destino (opcional)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El rol debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], ImpersonateDto.prototype, "roleId", void 0);

//# sourceMappingURL=impersonate.dto.js.map