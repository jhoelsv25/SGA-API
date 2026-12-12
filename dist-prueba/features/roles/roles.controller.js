"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RolesController", {
    enumerable: true,
    get: function() {
        return RolesController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _assignmenusdto = require("./dto/assign-menus.dto");
const _createroledto = require("./dto/create-role.dto");
const _roleresponsedto = require("./dto/role-response.dto");
const _updateroledto = require("./dto/update-role.dto");
const _rolesservice = require("./roles.service");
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
let RolesController = class RolesController {
    async findAll(soloActivos) {
        return this.rolesService.findAll(soloActivos);
    }
    async findById(id) {
        return this.rolesService.findById(id);
    }
    async create(dto, user, client) {
        return this.rolesService.create(dto, user.id, client.ip);
    }
    async update(id, dto, user, client) {
        return this.rolesService.update(id, dto, user.id, client.ip);
    }
    async delete(id, user, client) {
        return this.rolesService.delete(id, user.id, client.ip);
    }
    async assignMenus(id, dto, user, client) {
        return this.rolesService.assignMenus(id, dto, user.id, client.ip);
    }
    constructor(rolesService){
        this.rolesService = rolesService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar todos los roles del sistema con conteo de usuarios"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _roleresponsedto.RoleResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("soloActivos", new _common.ParseBoolPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Boolean
    ]),
    _ts_metadata("design:returntype", Promise)
], RolesController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de un rol y sus permisos asignados"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _roleresponsedto.RoleDetailResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], RolesController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: "Crear un nuevo rol adicional (no del sistema)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _roleresponsedto.RoleResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createroledto.CreateRoleDto === "undefined" ? Object : _createroledto.CreateRoleDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], RolesController.prototype, "create", null);
_ts_decorate([
    (0, _common.Put)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar nombre, descripción o estado de un rol"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _roleresponsedto.RoleResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _updateroledto.UpdateRoleDto === "undefined" ? Object : _updateroledto.UpdateRoleDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], RolesController.prototype, "update", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Desactivar un rol que no tenga cuentas asignadas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200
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
], RolesController.prototype, "delete", null);
_ts_decorate([
    (0, _common.Put)(":id/menus"),
    (0, _swagger.ApiOperation)({
        summary: "Asignar las opciones de menú del rol"
    }),
    (0, _swagger.ApiResponse)({
        status: 200
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Rol Administrador o menú no vigente"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _assignmenusdto.AssignMenusDto === "undefined" ? Object : _assignmenusdto.AssignMenusDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], RolesController.prototype, "assignMenus", null);
RolesController = _ts_decorate([
    (0, _swagger.ApiTags)("Seguridad - Roles y menús"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.roles.administrar"),
    (0, _common.Controller)("roles"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _rolesservice.RolesService === "undefined" ? Object : _rolesservice.RolesService
    ])
], RolesController);

//# sourceMappingURL=roles.controller.js.map