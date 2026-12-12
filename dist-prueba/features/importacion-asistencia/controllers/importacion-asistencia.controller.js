"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionAsistenciaController", {
    enumerable: true,
    get: function() {
        return ImportacionAsistenciaController;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _importacionasistenciaconstants = require("../constants/importacion-asistencia.constants");
const _importacionasistenciadto = require("../dto/importacion-asistencia.dto");
const _accesosservice = require("../../credenciales/accesos.service");
const _dto = require("../../credenciales/dto");
const _importacionasistenciaservice = require("../services/importacion-asistencia.service");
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
let ImportacionAsistenciaController = class ImportacionAsistenciaController {
    buscarPersonas(query) {
        return this.accesos.buscar(query.q);
    }
    listar() {
        return this.service.listar();
    }
    cierreDisponible(usuario) {
        return this.service.cierreDisponible(usuario);
    }
    crear(archivo, dto, usuario, info) {
        return this.service.crear(archivo, dto.mes, usuario, info.ip);
    }
    detalle(id) {
        return this.service.detalle(id);
    }
    vincular(id, dto, usuario, info) {
        return this.service.vincular(id, dto, usuario, info.ip);
    }
    ignorarSinVincular(id, usuario, info) {
        return this.service.ignorarSinVincular(id, usuario, info.ip);
    }
    corregirMarcas(id, dto, usuario, info) {
        return this.service.corregirMarcas(id, dto, usuario, info.ip);
    }
    confirmar(id, dto, usuario, info) {
        return this.service.confirmar(id, dto, usuario, info.ip);
    }
    cerrar(id, usuario, info) {
        return this.service.cerrar(id, usuario, info.ip);
    }
    async descartar(id, usuario, info) {
        await this.service.descartar(id, usuario, info.ip);
    }
    constructor(service, accesos){
        this.service = service;
        this.accesos = accesos;
    }
};
_ts_decorate([
    (0, _common.Get)("personas"),
    (0, _swagger.ApiOperation)({
        summary: "Buscar personas por DNI o nombre para vincular un código del reloj"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.BuscarAccesosDto === "undefined" ? Object : _dto.BuscarAccesosDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "buscarPersonas", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Importaciones recientes, por mes"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Get)("cierre-disponible"),
    (0, _swagger.ApiOperation)({
        summary: "Indica si el usuario puede cerrar la asistencia del mes"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "cierreDisponible", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", {
        limits: {
            fileSize: _importacionasistenciaconstants.IMPORTACION_ARCHIVO_MAX_BYTES + 1024 * 1024
        }
    })),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Subir el Excel del reloj de un mes y generar la vista previa (borrador)"
    }),
    _ts_param(0, (0, _common.UploadedFile)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof _importacionasistenciadto.CrearImportacionDto === "undefined" ? Object : _importacionasistenciadto.CrearImportacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "crear", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Detalle del mes: marcas, tardanzas y descuento por persona"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "detalle", null);
_ts_decorate([
    (0, _common.Patch)(":id/vinculo"),
    (0, _swagger.ApiOperation)({
        summary: "Vincular (o ignorar) un código del reloj con una persona"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _importacionasistenciadto.VincularEmpleadoDto === "undefined" ? Object : _importacionasistenciadto.VincularEmpleadoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "vincular", null);
_ts_decorate([
    (0, _common.Post)(":id/ignorar-sin-vincular"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Ignorar de una vez los códigos que siguen sin persona"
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
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "ignorarSinVincular", null);
_ts_decorate([
    (0, _common.Patch)(":id/marcas"),
    (0, _swagger.ApiOperation)({
        summary: "Corregir las marcas de un día en la vista previa"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _importacionasistenciadto.CorregirMarcasDto === "undefined" ? Object : _importacionasistenciadto.CorregirMarcasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "corregirMarcas", null);
_ts_decorate([
    (0, _common.Post)(":id/confirmar"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Confirmar la importación (pide confirmar el reemplazo si el mes ya tenía una)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _importacionasistenciadto.ConfirmarImportacionDto === "undefined" ? Object : _importacionasistenciadto.ConfirmarImportacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "confirmar", null);
_ts_decorate([
    (0, _common.Post)(":id/cerrar"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar la asistencia del mes: ya no se puede importar ni editar"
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
    _ts_metadata("design:returntype", void 0)
], ImportacionAsistenciaController.prototype, "cerrar", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _common.HttpCode)(204),
    (0, _swagger.ApiOperation)({
        summary: "Descartar un borrador"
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
], ImportacionAsistenciaController.prototype, "descartar", null);
ImportacionAsistenciaController = _ts_decorate([
    (0, _swagger.ApiTags)("Importar asistencia del personal (RF-022 V10)"),
    (0, _decorators.MenuAccess)(_constants.MENU_IMPORTAR_ASISTENCIA),
    (0, _common.Controller)("importacion-asistencia"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _importacionasistenciaservice.ImportacionAsistenciaService === "undefined" ? Object : _importacionasistenciaservice.ImportacionAsistenciaService,
        typeof _accesosservice.AccesosService === "undefined" ? Object : _accesosservice.AccesosService
    ])
], ImportacionAsistenciaController);

//# sourceMappingURL=importacion-asistencia.controller.js.map