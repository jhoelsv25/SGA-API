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
    get RoleDetailResponseDto () {
        return RoleDetailResponseDto;
    },
    get RoleResponseDto () {
        return RoleResponseDto;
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
let RoleResponseDto = class RoleResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID único del rol (UUID)"
    }),
    _ts_metadata("design:type", String)
], RoleResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del rol"
    }),
    _ts_metadata("design:type", String)
], RoleResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Descripción del rol"
    }),
    _ts_metadata("design:type", Object)
], RoleResponseDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si es un rol protegido del sistema"
    }),
    _ts_metadata("design:type", Boolean)
], RoleResponseDto.prototype, "esSistema", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado activo/inactivo del rol"
    }),
    _ts_metadata("design:type", Boolean)
], RoleResponseDto.prototype, "activo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Número de usuarios vigentes con este rol"
    }),
    _ts_metadata("design:type", Number)
], RoleResponseDto.prototype, "usuariosCount", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación"
    }),
    _ts_metadata("design:type", String)
], RoleResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última actualización"
    }),
    _ts_metadata("design:type", String)
], RoleResponseDto.prototype, "actualizadoEn", void 0);
let RoleDetailResponseDto = class RoleDetailResponseDto extends RoleResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "IDs de las opciones de menú asignadas al rol",
        type: [
            String
        ]
    }),
    _ts_metadata("design:type", Array)
], RoleDetailResponseDto.prototype, "menus", void 0);

//# sourceMappingURL=role-response.dto.js.map