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
    get PaginatedUsersResponseDto () {
        return PaginatedUsersResponseDto;
    },
    get TempPasswordResetResponseDto () {
        return TempPasswordResetResponseDto;
    },
    get UserCreatedResponseDto () {
        return UserCreatedResponseDto;
    },
    get UserPersonaDto () {
        return UserPersonaDto;
    },
    get UserResponseDto () {
        return UserResponseDto;
    },
    get UserRoleDto () {
        return UserRoleDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _constants = require("../constants");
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
let UserPersonaDto = class UserPersonaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la persona"
    }),
    _ts_metadata("design:type", String)
], UserPersonaDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de documento (dni, pasaporte, etc.)"
    }),
    _ts_metadata("design:type", String)
], UserPersonaDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número de documento de identidad"
    }),
    _ts_metadata("design:type", String)
], UserPersonaDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombres de la persona"
    }),
    _ts_metadata("design:type", String)
], UserPersonaDto.prototype, "nombres", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Apellido paterno"
    }),
    _ts_metadata("design:type", String)
], UserPersonaDto.prototype, "apellidoPaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Apellido materno"
    }),
    _ts_metadata("design:type", Object)
], UserPersonaDto.prototype, "apellidoMaterno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Correo electrónico"
    }),
    _ts_metadata("design:type", Object)
], UserPersonaDto.prototype, "correo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL de foto de rol"
    }),
    _ts_metadata("design:type", Object)
], UserPersonaDto.prototype, "fotoUrl", void 0);
let UserRoleDto = class UserRoleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del rol"
    }),
    _ts_metadata("design:type", String)
], UserRoleDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del rol"
    }),
    _ts_metadata("design:type", String)
], UserRoleDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si es un rol protegido del sistema"
    }),
    _ts_metadata("design:type", Boolean)
], UserRoleDto.prototype, "esSistema", void 0);
let UserResponseDto = class UserResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del usuario (UUID)"
    }),
    _ts_metadata("design:type", String)
], UserResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de usuario"
    }),
    _ts_metadata("design:type", String)
], UserResponseDto.prototype, "nombreUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado de la cuenta: activo, bloqueado o inactivo",
        enum: _constants.USER_STATUSES
    }),
    _ts_metadata("design:type", typeof _constants.UserStatus === "undefined" ? Object : _constants.UserStatus)
], UserResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si debe cambiar contraseña en el primer/siguiente ingreso"
    }),
    _ts_metadata("design:type", Boolean)
], UserResponseDto.prototype, "debeCambiarContrasena", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número de intentos fallidos de inicio de sesión"
    }),
    _ts_metadata("design:type", Number)
], UserResponseDto.prototype, "intentosFallidos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha y hora del último acceso"
    }),
    _ts_metadata("design:type", Object)
], UserResponseDto.prototype, "ultimoAcceso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Datos de la persona asociada a la cuenta"
    }),
    _ts_metadata("design:type", typeof UserPersonaDto === "undefined" ? Object : UserPersonaDto)
], UserResponseDto.prototype, "persona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Rol asignado a la cuenta"
    }),
    _ts_metadata("design:type", typeof UserRoleDto === "undefined" ? Object : UserRoleDto)
], UserResponseDto.prototype, "rol", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación"
    }),
    _ts_metadata("design:type", String)
], UserResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última actualización"
    }),
    _ts_metadata("design:type", String)
], UserResponseDto.prototype, "actualizadoEn", void 0);
let UserCreatedResponseDto = class UserCreatedResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Datos del usuario creado"
    }),
    _ts_metadata("design:type", typeof UserResponseDto === "undefined" ? Object : UserResponseDto)
], UserCreatedResponseDto.prototype, "usuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Contraseña temporal autogenerada (se muestra UNA SOLA VEZ). null si la persona ya tenía cuenta",
        example: "Temp2026!aB",
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], UserCreatedResponseDto.prototype, "tempPassword", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "true si la persona ya tenía cuenta y solo se le agregaron cargo y roles"
    }),
    _ts_metadata("design:type", Boolean)
], UserCreatedResponseDto.prototype, "cuentaExistente", void 0);
let TempPasswordResetResponseDto = class TempPasswordResetResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Mensaje confirmando la operación"
    }),
    _ts_metadata("design:type", String)
], TempPasswordResetResponseDto.prototype, "message", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nueva contraseña temporal autogenerada (se muestra UNA SOLA VEZ)",
        example: "Temp2026!aB"
    }),
    _ts_metadata("design:type", String)
], TempPasswordResetResponseDto.prototype, "tempPassword", void 0);
let PaginatedUsersResponseDto = class PaginatedUsersResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            UserResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedUsersResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco para solicitar la siguiente página de usuarios (o null si no hay más)",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], PaginatedUsersResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si existen más registros en las siguientes páginas"
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedUsersResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Elementos por página"
    }),
    _ts_metadata("design:type", Number)
], PaginatedUsersResponseDto.prototype, "limit", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje informativo opcional"
    }),
    _ts_metadata("design:type", String)
], PaginatedUsersResponseDto.prototype, "mensaje", void 0);

//# sourceMappingURL=user-response.dto.js.map