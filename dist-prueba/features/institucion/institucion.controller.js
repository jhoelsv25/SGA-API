"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InstitucionController", {
    enumerable: true,
    get: function() {
        return InstitucionController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _institucionservice = require("./institucion.service");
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
let InstitucionController = class InstitucionController {
    async get() {
        return this.institucionService.get();
    }
    async update(dto, user, clientInfo) {
        return this.institucionService.update(dto, user.id, clientInfo.ip);
    }
    async patch(dto, user, clientInfo) {
        return this.institucionService.update(dto, user.id, clientInfo.ip);
    }
    async uploadLogo(files, user, clientInfo) {
        const file = files?.[0];
        return this.institucionService.uploadLogo(file, user.id, clientInfo.ip);
    }
    constructor(institucionService){
        this.institucionService = institucionService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.institucion.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar datos oficiales de la institución educativa"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Datos de la institución",
        type: _dto.InstitucionResponseDto
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], InstitucionController.prototype, "get", null);
_ts_decorate([
    (0, _common.Put)(),
    (0, _permisos.Permiso)("permiso.institucion.editar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar datos oficiales de la institución (Solo Administrador)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Institución actualizada exitosamente",
        type: _dto.InstitucionResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.UpdateInstitucionDto === "undefined" ? Object : _dto.UpdateInstitucionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], InstitucionController.prototype, "update", null);
_ts_decorate([
    (0, _common.Patch)(),
    (0, _permisos.Permiso)("permiso.institucion.editar"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar parcialmente datos de la institución (Solo Administrador)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Institución actualizada exitosamente",
        type: _dto.InstitucionResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.UpdateInstitucionDto === "undefined" ? Object : _dto.UpdateInstitucionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], InstitucionController.prototype, "patch", null);
_ts_decorate([
    (0, _common.Post)("logo"),
    (0, _permisos.Permiso)("permiso.institucion.editar"),
    (0, _common.UseInterceptors)((0, _platformexpress.AnyFilesInterceptor)()),
    (0, _swagger.ApiOperation)({
        summary: "Subir logo institucional (PNG o JPG de hasta 1 MB)"
    }),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiBody)({
        schema: {
            type: "object",
            properties: {
                logo: {
                    type: "string",
                    format: "binary",
                    description: "Archivo de imagen PNG o JPG (máximo 1 MB)"
                }
            }
        }
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Logo subido y actualizado exitosamente",
        type: _dto.InstitucionResponseDto
    }),
    _ts_param(0, (0, _common.UploadedFiles)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], InstitucionController.prototype, "uploadLogo", null);
InstitucionController = _ts_decorate([
    (0, _swagger.ApiTags)("Institución"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("institucion"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService
    ])
], InstitucionController);

//# sourceMappingURL=institucion.controller.js.map