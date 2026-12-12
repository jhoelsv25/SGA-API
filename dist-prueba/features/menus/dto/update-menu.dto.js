"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateMenuDto", {
    enumerable: true,
    get: function() {
        return UpdateMenuDto;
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
let UpdateMenuDto = class UpdateMenuDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre del contenedor u opción",
        example: "Operaciones Académicas",
        maxLength: 100
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El nombre debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(100, {
        message: "El nombre no puede superar 100 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateMenuDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ruta de navegación URL (solo para opciones, no contenedores)",
        example: "/docente/sesiones/registrar",
        maxLength: 255
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "La ruta debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "La ruta no puede superar 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdateMenuDto.prototype, "ruta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono visual",
        example: "calendar",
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
], UpdateMenuDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Orden relativo",
        example: 2,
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
], UpdateMenuDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del contenedor padre"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], UpdateMenuDto.prototype, "menuPadreId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Vigencia del menú",
        example: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)({
        message: "La vigencia debe ser un valor booleano"
    }),
    _ts_metadata("design:type", Boolean)
], UpdateMenuDto.prototype, "vigente", void 0);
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
], UpdateMenuDto.prototype, "aplicaciones", void 0);

//# sourceMappingURL=update-menu.dto.js.map