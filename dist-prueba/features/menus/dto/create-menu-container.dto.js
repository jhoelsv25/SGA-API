"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateMenuContainerDto", {
    enumerable: true,
    get: function() {
        return CreateMenuContainerDto;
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
let CreateMenuContainerDto = class CreateMenuContainerDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del módulo al que pertenece el contenedor",
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del módulo debe ser un UUID válido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El módulo es obligatorio"
    }),
    _ts_metadata("design:type", String)
], CreateMenuContainerDto.prototype, "moduloId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del contenedor (ej. 'Operaciones', 'Reportes')",
        example: "Operaciones",
        maxLength: 100
    }),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre del contenedor es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(100, {
        message: "El nombre no puede superar 100 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateMenuContainerDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono visual del contenedor",
        example: "folder",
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
], CreateMenuContainerDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Orden relativo dentro del módulo",
        example: 1,
        minimum: 1
    }),
    (0, _classvalidator.IsInt)({
        message: "El orden debe ser un número entero"
    }),
    (0, _classvalidator.Min)(1, {
        message: "El orden debe ser mayor o igual a 1"
    }),
    _ts_metadata("design:type", Number)
], CreateMenuContainerDto.prototype, "orden", void 0);

//# sourceMappingURL=create-menu-container.dto.js.map