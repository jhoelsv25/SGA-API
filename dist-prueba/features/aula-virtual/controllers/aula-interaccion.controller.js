"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaInteraccionController", {
    enumerable: true,
    get: function() {
        return AulaInteraccionController;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../../common/anio-lectivo");
const _decorators = require("../../../common/decorators");
const _constants = require("../constants");
const _dto = require("../dto");
const _chataulagateway = require("../gateways/chat-aula.gateway");
const _services = require("../services");
const _bimestreabiertoguard = require("../../cierre-bimestre/bimestre-abierto.guard");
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
const OPCIONES_SUBIDA = {
    limits: {
        fileSize: _constants.LIMITE_DURO_SUBIDA_BYTES
    }
};
const CAMPOS_ARCHIVOS_MURO = [
    {
        name: "archivos",
        maxCount: _constants.MAX_ARCHIVOS_PUBLICACION_MURO
    },
    {
        name: "archivo",
        maxCount: 1
    }
];
function extraerArchivosMuro(files) {
    return [
        ...files?.archivos ?? [],
        ...files?.archivo ?? []
    ];
}
let AulaInteraccionController = class AulaInteraccionController {
    async listarMuro(cursoSeccionId, usuario) {
        return this.interaccionSvc.listarPublicacionesMuro(cursoSeccionId, usuario);
    }
    async crearPublicacion(cursoSeccionId, dto, usuario, files, clientInfo) {
        const pub = await this.interaccionSvc.crearPublicacion(cursoSeccionId, dto, usuario, extraerArchivosMuro(files), clientInfo?.ip);
        this.chatGateway.emitirEventoMuro(cursoSeccionId, "muro:publicacion_creada", {
            publicacion: pub
        });
        return pub;
    }
    async editarPublicacion(id, dto, usuario, files, clientInfo) {
        const pub = await this.interaccionSvc.editarPublicacion(id, dto, usuario, extraerArchivosMuro(files), clientInfo?.ip);
        this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
            publicacion: pub
        });
        return pub;
    }
    async fijarPublicacion(id, dto, usuario, clientInfo) {
        const pub = await this.interaccionSvc.fijarPublicacion(id, dto, usuario, clientInfo?.ip);
        this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
            publicacion: pub
        });
        return pub;
    }
    async votarEncuesta(id, dto, usuario, clientInfo) {
        const pub = await this.interaccionSvc.votarEncuesta(id, dto, usuario, clientInfo?.ip);
        this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
            publicacion: pub
        });
        return pub;
    }
    async cerrarEncuesta(id, dto, usuario, clientInfo) {
        const pub = await this.interaccionSvc.cerrarEncuesta(id, dto, usuario, clientInfo?.ip);
        this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
            publicacion: pub
        });
        return pub;
    }
    async listarComentarios(id, usuario) {
        return this.interaccionSvc.listarComentarios(id, usuario);
    }
    async crearComentario(id, dto, usuario, clientInfo) {
        const comentario = await this.interaccionSvc.crearComentario(id, dto, usuario, clientInfo?.ip);
        if (comentario.cursoSeccionId) {
            this.chatGateway.emitirEventoMuro(comentario.cursoSeccionId, "muro:comentario_creado", {
                publicacionId: id,
                comentario
            });
        }
        return comentario;
    }
    async editarComentario(id, dto, usuario, clientInfo) {
        const comentario = await this.interaccionSvc.editarComentario(id, dto, usuario, clientInfo?.ip);
        if (comentario.cursoSeccionId) {
            this.chatGateway.emitirEventoMuro(comentario.cursoSeccionId, "muro:comentario_creado", {
                publicacionId: comentario.publicacionId,
                comentario
            });
        }
        return comentario;
    }
    async listarChat(cursoSeccionId, usuario) {
        return this.interaccionSvc.listarMensajesChat(cursoSeccionId, usuario);
    }
    async enviarMensajeChat(cursoSeccionId, dto, usuario, archivo) {
        const mensaje = await this.interaccionSvc.enviarMensajeChat(cursoSeccionId, dto, usuario, archivo);
        void this.chatGateway.emitirNuevoMensaje(cursoSeccionId, mensaje);
        return mensaje;
    }
    async obtenerMensajesNoLeidosChat(cursoSeccionId, usuario) {
        return this.interaccionSvc.obtenerMensajesNoLeidosChat(cursoSeccionId, usuario);
    }
    async marcarChatLeido(cursoSeccionId, usuario) {
        return this.interaccionSvc.marcarChatLeido(cursoSeccionId, usuario);
    }
    async ocultarContenido(tipo, id, dto, usuario, clientInfo) {
        const res = await this.interaccionSvc.ocultarContenido(tipo, id, dto, usuario, clientInfo?.ip);
        if (tipo === "chat") {
            this.chatGateway.emitirMensajeModerado(res.cursoSeccionId, id, false);
        } else {
            this.chatGateway.emitirEventoMuro(res.cursoSeccionId, "muro:moderado", {
                tipo,
                id,
                vigente: false
            });
        }
        return {
            mensaje: res.mensaje
        };
    }
    async restaurarContenido(tipo, id, usuario, clientInfo) {
        const res = await this.interaccionSvc.restaurarContenido(tipo, id, usuario, clientInfo?.ip);
        if (tipo === "chat") {
            this.chatGateway.emitirMensajeModerado(res.cursoSeccionId, id, true);
        } else {
            this.chatGateway.emitirEventoMuro(res.cursoSeccionId, "muro:moderado", {
                tipo,
                id,
                vigente: true
            });
        }
        return {
            mensaje: res.mensaje
        };
    }
    async listarHistorialModeracion(cursoSeccionId, usuario) {
        return this.interaccionSvc.listarHistorialModeracion(cursoSeccionId, usuario);
    }
    async registrarActividad(dto, usuario) {
        return this.actividadSvc.registrarActividad(dto, usuario);
    }
    async obtenerActividadMaterial(materialId, usuario) {
        return this.actividadSvc.obtenerActividadMaterial(materialId, usuario);
    }
    async obtenerActividadTarea(tareaId, usuario) {
        return this.actividadSvc.obtenerActividadTarea(tareaId, usuario);
    }
    constructor(interaccionSvc, actividadSvc, chatGateway){
        this.interaccionSvc = interaccionSvc;
        this.actividadSvc = actividadSvc;
        this.chatGateway = chatGateway;
    }
};
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/muro"),
    (0, _swagger.ApiOperation)({
        summary: "Listar publicaciones del muro del curso"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "listarMuro", null);
_ts_decorate([
    (0, _common.Post)("cursos/:cursoSeccionId/muro"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileFieldsInterceptor)(CAMPOS_ARCHIVOS_MURO, OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Publicar en el muro del curso (admite múltiples archivos y enlaces)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _common.UploadedFiles)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CrearPublicacionDto === "undefined" ? Object : _dto.CrearPublicacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ArchivosMuroSubidos === "undefined" ? Object : ArchivosMuroSubidos,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "crearPublicacion", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "publicacionMuro",
        param: "id"
    }),
    (0, _common.Patch)("muro/publicaciones/:id"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileFieldsInterceptor)(CAMPOS_ARCHIVOS_MURO, OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Editar una publicación dentro de los 15 minutos"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la publicación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _common.UploadedFiles)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.EditarPublicacionDto === "undefined" ? Object : _dto.EditarPublicacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ArchivosMuroSubidos === "undefined" ? Object : ArchivosMuroSubidos,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "editarPublicacion", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "publicacionMuro",
        param: "id"
    }),
    (0, _common.Patch)("muro/publicaciones/:id/fijar"),
    (0, _swagger.ApiOperation)({
        summary: "Fijar o desfijar publicación arriba del muro (solo docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la publicación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.FijarPublicacionDto === "undefined" ? Object : _dto.FijarPublicacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "fijarPublicacion", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "publicacionMuro",
        param: "id"
    }),
    (0, _common.Post)("muro/publicaciones/:id/votar"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar o cambiar voto en una encuesta del muro"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la publicación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.VotarEncuestaDto === "undefined" ? Object : _dto.VotarEncuestaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "votarEncuesta", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "publicacionMuro",
        param: "id"
    }),
    (0, _common.Patch)("muro/publicaciones/:id/cerrar-encuesta"),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar o reabrir una encuesta del muro (solo docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la publicación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CerrarEncuestaDto === "undefined" ? Object : _dto.CerrarEncuestaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "cerrarEncuesta", null);
_ts_decorate([
    (0, _common.Get)("muro/publicaciones/:id/comentarios"),
    (0, _swagger.ApiOperation)({
        summary: "Listar comentarios de una publicación"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la publicación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "listarComentarios", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "publicacionMuro",
        param: "id"
    }),
    (0, _common.Post)("muro/publicaciones/:id/comentarios"),
    (0, _swagger.ApiOperation)({
        summary: "Comentar una publicación"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la publicación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CrearComentarioDto === "undefined" ? Object : _dto.CrearComentarioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "crearComentario", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "comentarioMuro",
        param: "id"
    }),
    (0, _common.Patch)("muro/comentarios/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Editar un comentario dentro de los 15 minutos"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del comentario"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.EditarComentarioDto === "undefined" ? Object : _dto.EditarComentarioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "editarComentario", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/chat"),
    (0, _swagger.ApiOperation)({
        summary: "Listar mensajes del chat grupal del curso"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "listarChat", null);
_ts_decorate([
    (0, _common.Post)("cursos/:cursoSeccionId/chat"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Enviar mensaje al chat grupal del curso"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _common.UploadedFile)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.EnviarMensajeChatDto === "undefined" ? Object : _dto.EnviarMensajeChatDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Express === "undefined" || typeof Express.Multer === "undefined" || typeof Express.Multer.File === "undefined" ? Object : Express.Multer.File
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "enviarMensajeChat", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/chat/no-leidos"),
    (0, _swagger.ApiOperation)({
        summary: "Contador de mensajes sin leer en el chat grupal"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "obtenerMensajesNoLeidosChat", null);
_ts_decorate([
    (0, _common.Post)("cursos/:cursoSeccionId/chat/marcar-leido"),
    (0, _swagger.ApiOperation)({
        summary: "Marcar el chat grupal como leído"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "marcarChatLeido", null);
_ts_decorate([
    (0, _common.Post)("moderacion/:tipo/:id/ocultar"),
    (0, _swagger.ApiOperation)({
        summary: "Ocultar publicación, comentario o mensaje por moderación (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "tipo",
        enum: [
            "publicacion",
            "comentario",
            "chat"
        ]
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del contenido a ocultar"
    }),
    _ts_param(0, (0, _common.Param)("tipo")),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof TipoModeracion === "undefined" ? Object : TipoModeracion,
        String,
        typeof _dto.OcultarContenidoDto === "undefined" ? Object : _dto.OcultarContenidoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "ocultarContenido", null);
_ts_decorate([
    (0, _common.Post)("moderacion/:tipo/:id/restaurar"),
    (0, _swagger.ApiOperation)({
        summary: "Restaurar publicación, comentario o mensaje ocultado (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "tipo",
        enum: [
            "publicacion",
            "comentario",
            "chat"
        ]
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del contenido a restaurar"
    }),
    _ts_param(0, (0, _common.Param)("tipo")),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof TipoModeracion === "undefined" ? Object : TipoModeracion,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "restaurarContenido", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/moderacion"),
    (0, _swagger.ApiOperation)({
        summary: "Historial de moderación del curso (docente y directivos)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "listarHistorialModeracion", null);
_ts_decorate([
    (0, _common.Post)("actividad"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar actividad automática de un estudiante en un material o tarea"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.RegistrarActividadDto === "undefined" ? Object : _dto.RegistrarActividadDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "registrarActividad", null);
_ts_decorate([
    (0, _common.Get)("materiales/:materialId/actividad"),
    (0, _swagger.ApiOperation)({
        summary: "Ver qué estudiantes revisaron o descargaron un material"
    }),
    (0, _swagger.ApiParam)({
        name: "materialId",
        description: "UUID del material"
    }),
    _ts_param(0, (0, _common.Param)("materialId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "obtenerActividadMaterial", null);
_ts_decorate([
    (0, _common.Get)("tareas/:tareaId/actividad"),
    (0, _swagger.ApiOperation)({
        summary: "Ver qué estudiantes abrieron o completaron una tarea"
    }),
    (0, _swagger.ApiParam)({
        name: "tareaId",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("tareaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaInteraccionController.prototype, "obtenerActividadTarea", null);
AulaInteraccionController = _ts_decorate([
    (0, _swagger.ApiTags)("Aula virtual - Interacción y actividad"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso."
    }),
    (0, _common.Controller)("aula-virtual"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.AulaInteraccionService === "undefined" ? Object : _services.AulaInteraccionService,
        typeof _services.AulaActividadService === "undefined" ? Object : _services.AulaActividadService,
        typeof _chataulagateway.ChatAulaGateway === "undefined" ? Object : _chataulagateway.ChatAulaGateway
    ])
], AulaInteraccionController);

//# sourceMappingURL=aula-interaccion.controller.js.map