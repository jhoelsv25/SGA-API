"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateRoleDto", {
    enumerable: true,
    get: function() {
        return UpdateRoleDto;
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
let UpdateRoleDto = class UpdateRoleDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre del rol (no modificable si es rol del sistema)",
        example: "Coordinador General",
        maxLength: 50
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El nombre del rol debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El nombre no puede exceder 50 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateRoleDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Descripción de las responsabilidades del rol",
        example: "Supervisa todas las áreas académicas",
        maxLength: 255
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "La descripción debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "La descripción no puede exceder 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateRoleDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Estado de activación del rol",
        example: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)({
        message: "El estado activo debe ser un valor booleano"
    }),
    _ts_metadata("design:type", Boolean)
], UpdateRoleDto.prototype, "activo", void 0);

//# sourceMappingURL=update-role.dto.js.map