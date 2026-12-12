"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateSeccionDto", {
    enumerable: true,
    get: function() {
        return UpdateSeccionDto;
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
let UpdateSeccionDto = class UpdateSeccionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "A",
        description: "Nombre o letra de la sección"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser una cadena de texto."
    }),
    (0, _classvalidator.MaxLength)(10, {
        message: "El nombre no puede exceder 10 caracteres."
    }),
    _ts_metadata("design:type", String)
], UpdateSeccionDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Pab. B – 202",
        description: "Aula o ambiente asignado a la sección"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El aula debe ser una cadena de texto."
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El aula no puede exceder 50 caracteres."
    }),
    _ts_metadata("design:type", String)
], UpdateSeccionDto.prototype, "aula", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: 38,
        description: "Capacidad de vacantes de la sección (debe ser mayor que 0)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)({
        message: "Las vacantes deben ser un número entero."
    }),
    (0, _classvalidator.Min)(1, {
        message: "Las vacantes deben ser mayores que 0."
    }),
    _ts_metadata("design:type", Number)
], UpdateSeccionDto.prototype, "vacantes", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e",
        description: "UUID del docente tutor (null para desasignar)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El tutor debe ser un UUID válido."
    }),
    _ts_metadata("design:type", Object)
], UpdateSeccionDto.prototype, "tutorId", void 0);

//# sourceMappingURL=update-seccion.dto.js.map