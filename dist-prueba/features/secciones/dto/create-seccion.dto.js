"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateSeccionDto", {
    enumerable: true,
    get: function() {
        return CreateSeccionDto;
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
let CreateSeccionDto = class CreateSeccionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
        description: "UUID del grado al que pertenece la sección"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El grado es obligatorio."
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El id del grado debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], CreateSeccionDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "A",
        description: "Nombre o letra de la sección (por ejemplo, A, B, C, Única)"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre es obligatorio."
    }),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser una cadena de texto."
    }),
    (0, _classvalidator.MaxLength)(10, {
        message: "El nombre no puede exceder 10 caracteres."
    }),
    _ts_metadata("design:type", String)
], CreateSeccionDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Pab. B – 201",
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
], CreateSeccionDto.prototype, "aula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 35,
        description: "Capacidad de vacantes de la sección (debe ser mayor que 0)"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Las vacantes son obligatorias."
    }),
    (0, _classvalidator.IsInt)({
        message: "Las vacantes deben ser un número entero."
    }),
    (0, _classvalidator.Min)(1, {
        message: "Las vacantes deben ser mayores que 0."
    }),
    _ts_metadata("design:type", Number)
], CreateSeccionDto.prototype, "vacantes", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e",
        description: "UUID del docente asignado como tutor"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El tutor debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], CreateSeccionDto.prototype, "tutorId", void 0);

//# sourceMappingURL=create-seccion.dto.js.map