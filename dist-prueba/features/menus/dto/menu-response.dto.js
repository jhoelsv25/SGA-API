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
    get MenuContainerResponseDto () {
        return MenuContainerResponseDto;
    },
    get MenuItemResponseDto () {
        return MenuItemResponseDto;
    },
    get MenuOptionResponseDto () {
        return MenuOptionResponseDto;
    },
    get ModuleMenuTreeResponseDto () {
        return ModuleMenuTreeResponseDto;
    },
    get ModuleResponseDto () {
        return ModuleResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let ModuleResponseDto = class ModuleResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del módulo"
    }),
    _ts_metadata("design:type", String)
], ModuleResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código del módulo"
    }),
    _ts_metadata("design:type", String)
], ModuleResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del módulo"
    }),
    _ts_metadata("design:type", String)
], ModuleResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono del módulo"
    }),
    _ts_metadata("design:type", Object)
], ModuleResponseDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Orden del módulo"
    }),
    _ts_metadata("design:type", Number)
], ModuleResponseDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Vigencia del módulo"
    }),
    _ts_metadata("design:type", Boolean)
], ModuleResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación"
    }),
    _ts_metadata("design:type", String)
], ModuleResponseDto.prototype, "creadoEn", void 0);
let MenuOptionResponseDto = class MenuOptionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la opción"
    }),
    _ts_metadata("design:type", String)
], MenuOptionResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de la opción"
    }),
    _ts_metadata("design:type", String)
], MenuOptionResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Ruta de navegación"
    }),
    _ts_metadata("design:type", String)
], MenuOptionResponseDto.prototype, "ruta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono de la opción"
    }),
    _ts_metadata("design:type", Object)
], MenuOptionResponseDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Orden dentro del contenedor"
    }),
    _ts_metadata("design:type", Number)
], MenuOptionResponseDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Vigencia de la opción"
    }),
    _ts_metadata("design:type", Boolean)
], MenuOptionResponseDto.prototype, "vigente", void 0);
let MenuContainerResponseDto = class MenuContainerResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del contenedor"
    }),
    _ts_metadata("design:type", String)
], MenuContainerResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del contenedor"
    }),
    _ts_metadata("design:type", String)
], MenuContainerResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono del contenedor"
    }),
    _ts_metadata("design:type", Object)
], MenuContainerResponseDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Orden dentro del módulo"
    }),
    _ts_metadata("design:type", Number)
], MenuContainerResponseDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Vigencia del contenedor"
    }),
    _ts_metadata("design:type", Boolean)
], MenuContainerResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de opciones pertenecientes a este contenedor",
        type: [
            MenuOptionResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MenuContainerResponseDto.prototype, "opciones", void 0);
let ModuleMenuTreeResponseDto = class ModuleMenuTreeResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del módulo"
    }),
    _ts_metadata("design:type", String)
], ModuleMenuTreeResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código del módulo"
    }),
    _ts_metadata("design:type", String)
], ModuleMenuTreeResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del módulo"
    }),
    _ts_metadata("design:type", String)
], ModuleMenuTreeResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono del módulo"
    }),
    _ts_metadata("design:type", Object)
], ModuleMenuTreeResponseDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Orden del módulo"
    }),
    _ts_metadata("design:type", Number)
], ModuleMenuTreeResponseDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Contenedores de este módulo con sus opciones visibles",
        type: [
            MenuContainerResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ModuleMenuTreeResponseDto.prototype, "contenedores", void 0);
let MenuItemResponseDto = class MenuItemResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del elemento de menú"
    }),
    _ts_metadata("design:type", String)
], MenuItemResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del menú padre (si es opción)"
    }),
    _ts_metadata("design:type", Object)
], MenuItemResponseDto.prototype, "menuPadreId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del módulo"
    }),
    _ts_metadata("design:type", String)
], MenuItemResponseDto.prototype, "moduloId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre"
    }),
    _ts_metadata("design:type", String)
], MenuItemResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ruta"
    }),
    _ts_metadata("design:type", Object)
], MenuItemResponseDto.prototype, "ruta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ícono"
    }),
    _ts_metadata("design:type", Object)
], MenuItemResponseDto.prototype, "icono", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Orden"
    }),
    _ts_metadata("design:type", Number)
], MenuItemResponseDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Es contenedor"
    }),
    _ts_metadata("design:type", Boolean)
], MenuItemResponseDto.prototype, "esContenedor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Vigente"
    }),
    _ts_metadata("design:type", Boolean)
], MenuItemResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Aplicaciones donde se muestra la opción",
        enum: [
            "web",
            "escritorio",
            "app"
        ],
        isArray: true
    }),
    _ts_metadata("design:type", Array)
], MenuItemResponseDto.prototype, "aplicaciones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación"
    }),
    _ts_metadata("design:type", String)
], MenuItemResponseDto.prototype, "creadoEn", void 0);

//# sourceMappingURL=menu-response.dto.js.map