"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MenusController", {
    enumerable: true,
    get: function() {
        return MenusController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _createmenucontainerdto = require("./dto/create-menu-container.dto");
const _createmenuoptiondto = require("./dto/create-menu-option.dto");
const _createmoduledto = require("./dto/create-module.dto");
const _menuresponsedto = require("./dto/menu-response.dto");
const _updatemenudto = require("./dto/update-menu.dto");
const _updatemoduledto = require("./dto/update-module.dto");
const _menusservice = require("./menus.service");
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
let MenusController = class MenusController {
    async getMyMenu(user) {
        return this.menusService.getUserMenu(user.roleId, user.role);
    }
    async findAllModules(soloVigentes) {
        return this.menusService.findAllModules(soloVigentes);
    }
    async findModuleById(id) {
        return this.menusService.findModuleById(id);
    }
    async createModule(dto, user, client) {
        return this.menusService.createModule(dto, user.id, client.ip);
    }
    async updateModule(id, dto, user, client) {
        return this.menusService.updateModule(id, dto, user.id, client.ip);
    }
    async findAllMenuItems(moduloId) {
        return this.menusService.findAllMenuItems(moduloId);
    }
    async createContainer(dto, user, client) {
        return this.menusService.createContainer(dto, user.id, client.ip);
    }
    async createOption(dto, user, client) {
        return this.menusService.createOption(dto, user.id, client.ip);
    }
    async updateMenuItem(id, dto, user, client) {
        return this.menusService.updateMenuItem(id, dto, user.id, client.ip);
    }
    async deleteMenuItem(id, user, client) {
        return this.menusService.deleteMenuItem(id, user.id, client.ip);
    }
    constructor(menusService){
        this.menusService = menusService;
    }
};
_ts_decorate([
    (0, _common.Get)("my-menu"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener la estructura de menú y pantallas autorizadas para el rol del usuario autenticado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _menuresponsedto.ModuleMenuTreeResponseDto
        ]
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "getMyMenu", null);
_ts_decorate([
    (0, _common.Get)("modules"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar todos los módulos configurados en el sistema"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _menuresponsedto.ModuleResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("soloVigentes", new _common.ParseBoolPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Boolean
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "findAllModules", null);
_ts_decorate([
    (0, _common.Get)("modules/:id"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de un módulo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _menuresponsedto.ModuleResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "findModuleById", null);
_ts_decorate([
    (0, _common.Post)("modules"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Crear un nuevo módulo en el sistema"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _menuresponsedto.ModuleResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createmoduledto.CreateModuleDto === "undefined" ? Object : _createmoduledto.CreateModuleDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "createModule", null);
_ts_decorate([
    (0, _common.Put)("modules/:id"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar datos, orden o vigencia de un módulo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _menuresponsedto.ModuleResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _updatemoduledto.UpdateModuleDto === "undefined" ? Object : _updatemoduledto.UpdateModuleDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "updateModule", null);
_ts_decorate([
    (0, _common.Get)("items"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar elementos de menú planos (contenedores y opciones)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _menuresponsedto.MenuItemResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("moduloId")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "findAllMenuItems", null);
_ts_decorate([
    (0, _common.Post)("containers"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Crear un contenedor dentro de un módulo (sin ruta ni padre)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _menuresponsedto.MenuItemResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createmenucontainerdto.CreateMenuContainerDto === "undefined" ? Object : _createmenucontainerdto.CreateMenuContainerDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "createContainer", null);
_ts_decorate([
    (0, _common.Post)("options"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Crear una opción de menú (pantalla con ruta dentro de un contenedor)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _menuresponsedto.MenuItemResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createmenuoptiondto.CreateMenuOptionDto === "undefined" ? Object : _createmenuoptiondto.CreateMenuOptionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "createOption", null);
_ts_decorate([
    (0, _common.Put)("items/:id"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar un elemento de menú (contenedor u opción)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _menuresponsedto.MenuItemResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _updatemenudto.UpdateMenuDto === "undefined" ? Object : _updatemenudto.UpdateMenuDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MenusController.prototype, "updateMenuItem", null);
_ts_decorate([
    (0, _common.Delete)("items/:id"),
    (0, _permisos.Permiso)("permiso.menus.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar o desactivar un elemento de menú"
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
], MenusController.prototype, "deleteMenuItem", null);
MenusController = _ts_decorate([
    (0, _swagger.ApiTags)("Seguridad - Módulos y Menú"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("menus"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _menusservice.MenusService === "undefined" ? Object : _menusservice.MenusService
    ])
], MenusController);

//# sourceMappingURL=menus.controller.js.map