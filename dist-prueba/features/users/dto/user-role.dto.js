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
    get AddUserRoleDto () {
        return AddUserRoleDto;
    },
    get UserRoleAssignmentDto () {
        return UserRoleAssignmentDto;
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
let AddUserRoleDto = class AddUserRoleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del rol a asignar",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "Seleccione un rol válido."
    }),
    _ts_metadata("design:type", String)
], AddUserRoleDto.prototype, "rolId", void 0);
let UserRoleAssignmentDto = class UserRoleAssignmentDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la asignación"
    }),
    _ts_metadata("design:type", String)
], UserRoleAssignmentDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del rol"
    }),
    _ts_metadata("design:type", String)
], UserRoleAssignmentDto.prototype, "rolId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Docente"
    }),
    _ts_metadata("design:type", String)
], UserRoleAssignmentDto.prototype, "rolNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true,
        description: "Rol con el que inicia sesión"
    }),
    _ts_metadata("design:type", Boolean)
], UserRoleAssignmentDto.prototype, "esPrincipal", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true,
        description: "false = rol retirado (historial)"
    }),
    _ts_metadata("design:type", Boolean)
], UserRoleAssignmentDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-09 10:00:00"
    }),
    _ts_metadata("design:type", String)
], UserRoleAssignmentDto.prototype, "asignadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Usuario que asignó el rol"
    }),
    _ts_metadata("design:type", Object)
], UserRoleAssignmentDto.prototype, "asignadoPor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-10-10 08:00:00"
    }),
    _ts_metadata("design:type", Object)
], UserRoleAssignmentDto.prototype, "retiradoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Usuario que retiró el rol"
    }),
    _ts_metadata("design:type", Object)
], UserRoleAssignmentDto.prototype, "retiradoPor", void 0);

//# sourceMappingURL=user-role.dto.js.map