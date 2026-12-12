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
    get AuthModuleDto () {
        return AuthModuleDto;
    },
    get AuthResponseDto () {
        return AuthResponseDto;
    },
    get AuthRoleDto () {
        return AuthRoleDto;
    },
    get CurrentUserDto () {
        return CurrentUserDto;
    },
    get ImpersonatedByDto () {
        return ImpersonatedByDto;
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
let AuthRoleDto = class AuthRoleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], AuthRoleDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Docente"
    }),
    _ts_metadata("design:type", String)
], AuthRoleDto.prototype, "name", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true,
        description: "Rol con el que inicia sesión"
    }),
    _ts_metadata("design:type", Boolean)
], AuthRoleDto.prototype, "isPrincipal", void 0);
let ImpersonatedByDto = class ImpersonatedByDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], ImpersonatedByDto.prototype, "userId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "admin"
    }),
    _ts_metadata("design:type", String)
], ImpersonatedByDto.prototype, "username", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Administrador"
    }),
    _ts_metadata("design:type", String)
], ImpersonatedByDto.prototype, "role", void 0);
let CurrentUserDto = class CurrentUserDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "admin"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "username", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "admin@colegio.edu.pe"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "email", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Juan Carlos"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "firstName", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "García López"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "lastName", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: [
            "administrador"
        ],
        type: [
            String
        ]
    }),
    _ts_metadata("design:type", Array)
], CurrentUserDto.prototype, "roles", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "b3f07a41-3829-4505-89f5-7e23114d5e90"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "institutionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "I.E. Mariscal Cáceres"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "institutionName", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "https://ejemplo.com/avatar.png"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "avatarUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: false,
        description: "Indica si el usuario debe cambiar su contraseña obligatoriamente"
    }),
    _ts_metadata("design:type", Boolean)
], CurrentUserDto.prototype, "mustChangePassword", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            AuthRoleDto
        ],
        description: "Roles vigentes del usuario"
    }),
    _ts_metadata("design:type", Array)
], CurrentUserDto.prototype, "userRoles", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "activeRoleId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Docente",
        description: "Rol activo en esta sesión"
    }),
    _ts_metadata("design:type", String)
], CurrentUserDto.prototype, "activeRoleName", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ],
        description: "Rutas de menú del rol activo. Registrar en el calendario exige /admin/calendario."
    }),
    _ts_metadata("design:type", Array)
], CurrentUserDto.prototype, "menuRoutes", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ImpersonatedByDto,
        description: "Información del Administrador o Soporte TI cuando la sesión es simulada"
    }),
    _ts_metadata("design:type", typeof ImpersonatedByDto === "undefined" ? Object : ImpersonatedByDto)
], CurrentUserDto.prototype, "impersonatedBy", void 0);
let AuthModuleDto = class AuthModuleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"
    }),
    _ts_metadata("design:type", String)
], AuthModuleDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Matrículas"
    }),
    _ts_metadata("design:type", String)
], AuthModuleDto.prototype, "name", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "matriculas"
    }),
    _ts_metadata("design:type", String)
], AuthModuleDto.prototype, "code", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "user-check"
    }),
    _ts_metadata("design:type", String)
], AuthModuleDto.prototype, "icon", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "/matriculas"
    }),
    _ts_metadata("design:type", String)
], AuthModuleDto.prototype, "path", void 0);
let AuthResponseDto = class AuthResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Inicio de sesión exitoso"
    }),
    _ts_metadata("design:type", String)
], AuthResponseDto.prototype, "message", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }),
    _ts_metadata("design:type", String)
], AuthResponseDto.prototype, "accessToken", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: CurrentUserDto
    }),
    _ts_metadata("design:type", typeof CurrentUserDto === "undefined" ? Object : CurrentUserDto)
], AuthResponseDto.prototype, "user", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            AuthModuleDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AuthResponseDto.prototype, "modules", void 0);

//# sourceMappingURL=auth-response.dto.js.map