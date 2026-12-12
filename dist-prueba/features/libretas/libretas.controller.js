"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LibretasController", {
    enumerable: true,
    get: function() {
        return LibretasController;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _nodefs = require("node:fs");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../common/anio-lectivo");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _constants1 = require("./constants");
const _dto = require("./dto");
const _libretasservice = require("./libretas.service");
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
function aCarga(archivos) {
    return (archivos ?? []).map((archivo)=>({
            nombre: archivo.originalname,
            mime: archivo.mimetype,
            tamanoBytes: archivo.size,
            buffer: archivo.buffer
        }));
}
function actorDe(usuario) {
    return {
        id: usuario.id,
        roleId: usuario.roleId,
        role: usuario.role,
        personaId: usuario.personaId
    };
}
function leerAsignaciones(raw) {
    if (!raw?.trim()) return [];
    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch  {
        throw new _common.BadRequestException(_constants1.MENSAJES_LIBRETAS.ASIGNACION_INVALIDA);
    }
    if (!Array.isArray(parsed)) {
        throw new _common.BadRequestException(_constants1.MENSAJES_LIBRETAS.ASIGNACION_INVALIDA);
    }
    return parsed.flatMap((item)=>{
        if (!item || typeof item !== "object") return [];
        const fila = item;
        if (typeof fila.nombreArchivo !== "string" || typeof fila.matriculaId !== "string") return [];
        return [
            {
                nombreArchivo: fila.nombreArchivo,
                matriculaId: fila.matriculaId,
                motivo: typeof fila.motivo === "string" ? fila.motivo : undefined,
                origen: fila.origen === "ocr" ? "ocr" : undefined
            }
        ];
    });
}
let LibretasController = class LibretasController {
    contexto(usuario) {
        return this.service.contexto(actorDe(usuario));
    }
    programar(dto, usuario, clientInfo) {
        return this.service.programar(dto.periodoId, dto.fechaLimite, actorDe(usuario), clientInfo.ip);
    }
    cambiarFecha(periodoId, dto, usuario, clientInfo) {
        return this.service.cambiarFecha(periodoId, dto.fechaLimite, actorDe(usuario), clientInfo.ip);
    }
    vistaPrevia(archivos, dto, usuario) {
        return this.service.vistaPrevia(dto.seccionId, dto.periodoId, aCarga(archivos), actorDe(usuario));
    }
    publicar(archivos, dto, usuario, clientInfo) {
        return this.service.publicar(dto.seccionId, dto.periodoId, aCarga(archivos), leerAsignaciones(dto.asignaciones), actorDe(usuario), clientInfo.ip);
    }
    alcances(usuario) {
        return this.service.listarAlcances(actorDe(usuario));
    }
    cambiarAlcance(dto, usuario, clientInfo) {
        return this.service.cambiarAlcance(dto.rolId, dto.alcance, actorDe(usuario), clientInfo.ip);
    }
    seguimiento(periodoId, usuario) {
        return this.service.seguimiento(periodoId, actorDe(usuario));
    }
    detalle(seccionId, periodoId, usuario) {
        return this.service.detalle(seccionId, periodoId, actorDe(usuario));
    }
    mias(usuario) {
        return this.service.misLibretas(actorDe(usuario));
    }
    historial(id, usuario) {
        return this.service.historial(id, actorDe(usuario));
    }
    async archivo(id, usuario, clientInfo) {
        const archivo = await this.service.abrir(id, actorDe(usuario), clientInfo.ip);
        if (!(0, _nodefs.existsSync)(archivo.ruta)) {
            throw new _common.NotFoundException("El archivo PDF de la libreta no se encuentra en el servidor.");
        }
        return new _common.StreamableFile((0, _nodefs.createReadStream)(archivo.ruta), {
            type: "application/pdf",
            disposition: `inline; filename="${archivo.nombre.replace(/"/g, "")}"`
        });
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Get)("contexto"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "contexto", null);
_ts_decorate([
    (0, _common.Post)("programar"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ProgramarLibretasDto === "undefined" ? Object : _dto.ProgramarLibretasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "programar", null);
_ts_decorate([
    (0, _common.Patch)("programaciones/:periodoId"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _common.Param)("periodoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CambiarFechaLibretasDto === "undefined" ? Object : _dto.CambiarFechaLibretasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "cambiarFecha", null);
_ts_decorate([
    (0, _common.Post)("vista-previa"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _common.UseInterceptors)((0, _platformexpress.FilesInterceptor)("archivos", 60, {
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    })),
    _ts_param(0, (0, _common.UploadedFiles)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Array,
        typeof _dto.VistaPreviaLibretasDto === "undefined" ? Object : _dto.VistaPreviaLibretasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "vistaPrevia", null);
_ts_decorate([
    (0, _common.Post)("publicar"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _common.UseInterceptors)((0, _platformexpress.FilesInterceptor)("archivos", 60, {
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    })),
    _ts_param(0, (0, _common.UploadedFiles)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Array,
        typeof _dto.PublicarLibretasDto === "undefined" ? Object : _dto.PublicarLibretasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "publicar", null);
_ts_decorate([
    (0, _common.Get)("alcances"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "alcances", null);
_ts_decorate([
    (0, _common.Patch)("alcances"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CambiarAlcanceLibretasDto === "undefined" ? Object : _dto.CambiarAlcanceLibretasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "cambiarAlcance", null);
_ts_decorate([
    (0, _common.Get)("seguimiento"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _common.Query)("periodoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "seguimiento", null);
_ts_decorate([
    (0, _common.Get)("seguimiento/:seccionId"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)("periodoId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "detalle", null);
_ts_decorate([
    (0, _common.Get)("mias"),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_LIBRETAS),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "mias", null);
_ts_decorate([
    (0, _common.Get)(":id/historial"),
    (0, _decorators.MenuAccess)(_constants.MENU_LIBRETAS),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], LibretasController.prototype, "historial", null);
_ts_decorate([
    (0, _common.Get)(":id/archivo"),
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
], LibretasController.prototype, "archivo", null);
LibretasController = _ts_decorate([
    (0, _swagger.ApiTags)("Libretas"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false
    }),
    (0, _common.Controller)("libretas"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _libretasservice.LibretasService === "undefined" ? Object : _libretasservice.LibretasService
    ])
], LibretasController);

//# sourceMappingURL=libretas.controller.js.map