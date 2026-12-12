"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get CargoResponseDto () {
        return CargoResponseDto;
    },
    get CargoRolDto () {
        return CargoRolDto;
    },
    get CreateCargoDto () {
        return CreateCargoDto;
    },
    get UpdateCargoDto () {
        return UpdateCargoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
let CreateCargoDto = class CreateCargoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Coordinador(a) académico"
    }),
    (0, _classtransformer.Transform)(({ value })=>typeof value === "string" ? value.trim() : value),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre del cargo es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(80, {
        message: "El nombre no puede superar 80 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateCargoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Coordinación pedagógica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "La descripción debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "La descripción no puede superar 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateCargoDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "IDs de los roles que se sugieren al asignar este cargo (solo sugerencia)",
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)({
        message: "Los roles sugeridos deben ser una lista"
    }),
    (0, _classvalidator.IsUUID)("all", {
        each: true,
        message: "Cada rol sugerido debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Array)
], CreateCargoDto.prototype, "rolesSugeridosIds", void 0);
let UpdateCargoDto = class UpdateCargoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Coordinador(a) académico"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>typeof value === "string" ? value.trim() : value),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre del cargo es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(80, {
        message: "El nombre no puede superar 80 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateCargoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Coordinación pedagógica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "La descripción debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "La descripción no puede superar 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateCargoDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Reemplaza la lista de roles sugeridos",
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)({
        message: "Los roles sugeridos deben ser una lista"
    }),
    (0, _classvalidator.IsUUID)("all", {
        each: true,
        message: "Cada rol sugerido debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Array)
], UpdateCargoDto.prototype, "rolesSugeridosIds", void 0);
let CargoRolDto = class CargoRolDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], CargoRolDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Subdirector"
    }),
    _ts_metadata("design:type", String)
], CargoRolDto.prototype, "nombre", void 0);
let CargoResponseDto = class CargoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], CargoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Coordinador(a) académico"
    }),
    _ts_metadata("design:type", String)
], CargoResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Coordinación pedagógica"
    }),
    _ts_metadata("design:type", Object)
], CargoResponseDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], CargoResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            CargoRolDto
        ],
        description: "Roles sugeridos (no dan permisos)"
    }),
    _ts_metadata("design:type", Array)
], CargoResponseDto.prototype, "rolesSugeridos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 3,
        description: "Personas con este cargo vigente"
    }),
    _ts_metadata("design:type", Number)
], CargoResponseDto.prototype, "personasCount", void 0);

//# sourceMappingURL=cargo.dto.js.map