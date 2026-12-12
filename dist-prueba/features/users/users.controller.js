"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UsersController", {
    enumerable: true,
    get: function() {
        return UsersController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _changeuserroledto = require("./dto/change-user-role.dto");
const _createuserdto = require("./dto/create-user.dto");
const _resetpassworddto = require("./dto/reset-password.dto");
const _updateusernamedto = require("./dto/update-username.dto");
const _userroledto = require("./dto/user-role.dto");
const _userquerydto = require("./dto/user-query.dto");
const _userresponsedto = require("./dto/user-response.dto");
const _usersservice = require("./users.service");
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let UsersController = class UsersController {
    async findUsers(query) {
        return this.usersService.findUsers(query);
    }
    async findEligiblePersonas(search) {
        return this.usersService.findEligiblePersonas(search);
    }
    async findById(id) {
        return this.usersService.findUserById(id);
    }
    async create(dto, user, client) {
        return this.usersService.create(dto, user.id, client.ip);
    }
    async changeRole(id, dto, user, client) {
        return this.usersService.changeRole(id, dto, user, client.ip);
    }
    async listRoles(id, historial) {
        return this.usersService.listRoles(id, historial ?? false);
    }
    async addRole(id, dto, user, client) {
        return this.usersService.addRole(id, dto, user, client.ip);
    }
    async setPrincipalRole(id, rolId, user, client) {
        return this.usersService.setPrincipalRole(id, rolId, user, client.ip);
    }
    async retireRole(id, rolId, user, client) {
        return this.usersService.retireRole(id, rolId, user, client.ip);
    }
    async updateUsername(id, dto, user, client) {
        return this.usersService.updateUsername(id, dto, user.id, client.ip);
    }
    async unlock(id, user, client) {
        return this.usersService.unlock(id, user.id, client.ip);
    }
    async deactivate(id, user, client) {
        return this.usersService.deactivate(id, user, client.ip);
    }
    async reactivate(id, user, client) {
        return this.usersService.reactivate(id, user.id, client.ip);
    }
    async resetPassword(id, dto, user, client) {
        const esAdministrador = user.role === "Administrador";
        return this.usersService.resetPassword(id, user.id, client.ip, dto, esAdministrador);
    }
    constructor(usersService){
        this.usersService = usersService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar cuentas de usuario con paginación, filtros por rol y estado, y búsqueda por nombre/usuario"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.PaginatedUsersResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _userquerydto.UserQueryDto === "undefined" ? Object : _userquerydto.UserQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "findUsers", null);
_ts_decorate([
    (0, _common.Get)("eligible-personas"),
    (0, _swagger.ApiOperation)({
        summary: "Listar personas del padrón que aún no tienen cuenta de usuario creada"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _userresponsedto.UserPersonaDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("search")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "findEligiblePersonas", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de una cuenta de usuario"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.UserResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: "Crear una nueva cuenta de usuario para una persona del padrón y retornar contraseña temporal única"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _userresponsedto.UserCreatedResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createuserdto.CreateUserDto === "undefined" ? Object : _createuserdto.CreateUserDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
_ts_decorate([
    (0, _common.Put)(":id/role"),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar el rol asignado a una cuenta de usuario"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.UserResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _changeuserroledto.ChangeUserRoleDto === "undefined" ? Object : _changeuserroledto.ChangeUserRoleDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "changeRole", null);
_ts_decorate([
    (0, _common.Get)(":id/roles"),
    (0, _swagger.ApiOperation)({
        summary: "Roles de la cuenta; con historial=true incluye los retirados"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _userroledto.UserRoleAssignmentDto
        ]
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)("historial", new _common.ParseBoolPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Boolean
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "listRoles", null);
_ts_decorate([
    (0, _common.Post)(":id/roles"),
    (0, _swagger.ApiOperation)({
        summary: "Asignar un rol adicional a la cuenta"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: [
            _userroledto.UserRoleAssignmentDto
        ]
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "La cuenta ya tiene ese rol"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _userroledto.AddUserRoleDto === "undefined" ? Object : _userroledto.AddUserRoleDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "addRole", null);
_ts_decorate([
    (0, _common.Patch)(":id/roles/:rolId/principal"),
    (0, _swagger.ApiOperation)({
        summary: "Marcar un rol de la cuenta como principal"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _userroledto.UserRoleAssignmentDto
        ]
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "La cuenta no tiene ese rol"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("rolId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "setPrincipalRole", null);
_ts_decorate([
    (0, _common.Delete)(":id/roles/:rolId"),
    (0, _swagger.ApiOperation)({
        summary: "Retirar un rol de la cuenta; queda en el historial"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _userroledto.UserRoleAssignmentDto
        ]
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Último rol, rol principal o autorretiro del rol Administrador"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("rolId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "retireRole", null);
_ts_decorate([
    (0, _common.Put)(":id/username"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar el nombre de usuario de una cuenta"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.UserResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _updateusernamedto.UpdateUsernameDto === "undefined" ? Object : _updateusernamedto.UpdateUsernameDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "updateUsername", null);
_ts_decorate([
    (0, _common.Patch)(":id/unlock"),
    (0, _swagger.ApiOperation)({
        summary: "Desbloquear una cuenta bloqueada por intentos fallidos"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.UserResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "unlock", null);
_ts_decorate([
    (0, _common.Patch)(":id/deactivate"),
    (0, _swagger.ApiOperation)({
        summary: "Desactivar una cuenta y cerrar todas sus sesiones abiertas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.UserResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "deactivate", null);
_ts_decorate([
    (0, _common.Patch)(":id/reactivate"),
    (0, _swagger.ApiOperation)({
        summary: "Reactivar una cuenta previamente desactivada"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.UserResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "reactivate", null);
_ts_decorate([
    (0, _common.Post)(":id/reset-password"),
    (0, _permisos.Permiso)("permiso.usuarios.restablecer_clave"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Restablecer contraseña de una cuenta (clave generada o definida manualmente) y cerrar sesiones abiertas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _userresponsedto.TempPasswordResetResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _resetpassworddto.ResetPasswordDto === "undefined" ? Object : _resetpassworddto.ResetPasswordDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], UsersController.prototype, "resetPassword", null);
UsersController = _ts_decorate([
    (0, _swagger.ApiTags)("Seguridad - Cuentas de Usuario"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.usuarios.administrar"),
    (0, _common.Controller)("users"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _usersservice.UsersService === "undefined" ? Object : _usersservice.UsersService
    ])
], UsersController);

//# sourceMappingURL=users.controller.js.map