"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateMenuOptionDto", {
    enumerable: true,
    get: function() {
        return CreateMenuOptionDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _aplicacionesmenuconstants = require("../../../common/constants/aplicaciones-menu.constants");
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
let CreateMenuOptionDto = class CreateMenuOptionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del módulo al que pertenece la opción",
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del módulo debe ser un UUID válido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El módulo es obligatorio"
    }),
    _ts_metadata("design:type", String)
], CreateMenuOptionDto.prototype, "moduloId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del contenedor padre al que pertenece la opción",
        example: "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El contenedor padre debe ser un UUID válido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El contenedor es obligatorio"
    }),
    _ts_metadata("design:type", String)
], CreateMenuOptionDto.prototype, "menuPadreId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de la opción de pantalla",
        example: "Registrar sesión de clase",
        maxLength: 100
    }),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre de la opción es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(100, {
        message: "El nombre no puede superar 100 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateMenuOptionDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Ruta de navegación URL en el frontend",
        example: "/docente/sesiones/registrar",
        maxLength: 255
    }),
    (0, _classvalidator.IsString)({
        message: "La ruta debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La ruta es obligatoria"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "La ruta no puede superar 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateMenuOptionDto.prototype, "ruta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono visual de la opción",
        example: "file-text",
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
], CreateMenuOptionDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Orden relativo dentro del contenedor",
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
], CreateMenuOptionDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Aplicaciones donde se muestra la opción (por defecto solo web)",
        enum: _aplicacionesmenuconstants.APLICACIONES_MENU,
        isArray: true,
        example: [
            "web",
            "escritorio"
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)({
        message: "Las aplicaciones deben ser una lista"
    }),
    (0, _classvalidator.ArrayMinSize)(1, {
        message: "Indica al menos una aplicación"
    }),
    (0, _classvalidator.ArrayUnique)({
        message: "Las aplicaciones no pueden repetirse"
    }),
    (0, _classvalidator.IsIn)(_aplicacionesmenuconstants.APLICACIONES_MENU, {
        each: true,
        message: "Aplicación no válida (web, escritorio o app)"
    }),
    _ts_metadata("design:type", Array)
], CreateMenuOptionDto.prototype, "aplicaciones", void 0);

//# sourceMappingURL=create-menu-option.dto.js.map