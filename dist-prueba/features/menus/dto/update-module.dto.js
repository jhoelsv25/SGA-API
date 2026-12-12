"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateModuleDto", {
    enumerable: true,
    get: function() {
        return UpdateModuleDto;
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
let UpdateModuleDto = class UpdateModuleDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código del módulo",
        example: "seguridad",
        maxLength: 30
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El código debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(30, {
        message: "El código no puede superar 30 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateModuleDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre legible del módulo",
        example: "Seguridad y Accesos",
        maxLength: 50
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El nombre no puede superar 50 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateModuleDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono visual del módulo",
        example: "shield-check",
        maxLength: 50
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El ícono debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El ícono no puede superar 50 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateModuleDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Orden relativo de visualización",
        example: 1,
        minimum: 1
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)({
        message: "El orden debe ser un número entero"
    }),
    (0, _classvalidator.Min)(1, {
        message: "El orden debe ser mayor o igual a 1"
    }),
    _ts_metadata("design:type", Number)
], UpdateModuleDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si el módulo está vigente",
        example: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)({
        message: "La vigencia debe ser un valor booleano"
    }),
    _ts_metadata("design:type", Boolean)
], UpdateModuleDto.prototype, "vigente", void 0);

//# sourceMappingURL=update-module.dto.js.map