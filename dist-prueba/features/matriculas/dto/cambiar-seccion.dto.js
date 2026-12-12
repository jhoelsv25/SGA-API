"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CambiarSeccionDto", {
    enumerable: true,
    get: function() {
        return CambiarSeccionDto;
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
let CambiarSeccionDto = class CambiarSeccionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la nueva sección (mismo grado y año)",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La nueva sección es obligatoria"
    }),
    _ts_metadata("design:type", String)
], CambiarSeccionDto.prototype, "nuevaSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo del cambio de sección",
        example: "Ajuste de convivencia escolar / solicitud de apoderado"
    }),
    (0, _classvalidator.IsString)({
        message: "El motivo debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El motivo del cambio es obligatorio"
    }),
    (0, _classvalidator.MinLength)(3, {
        message: "El motivo debe tener al menos 3 caracteres"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "El motivo no puede exceder 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], CambiarSeccionDto.prototype, "motivo", void 0);

//# sourceMappingURL=cambiar-seccion.dto.js.map