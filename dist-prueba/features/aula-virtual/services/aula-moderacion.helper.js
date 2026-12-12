"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaModeracionHelper", {
    enumerable: true,
    get: function() {
        return AulaModeracionHelper;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
const _utils = require("../utils");
let AulaModeracionHelper = class AulaModeracionHelper {
    async ocultarContenido(tipo, id, dto, usuario, ip) {
        const validacionMotivo = (0, _utils.validarMotivoOcultamiento)(dto.motivo);
        if (!validacionMotivo.valido) throw new _common.BadRequestException(validacionMotivo.mensaje);
        const { cursoSeccionId, tabla } = await this.resolverObjetivoModeracion(tipo, id, usuario);
        const motivoLimpio = dto.motivo.trim();
        await this.repository.ocultarContenido(tipo, id, usuario.id, motivoLimpio);
        await this.ctx.auditar("eliminar", tabla, id, usuario.id, {
            vigente: true
        }, {
            vigente: false,
            motivo: motivoLimpio
        }, ip);
        return {
            mensaje: _constants.MENSAJES_INTERACCION.CONTENIDO_OCULTADO,
            cursoSeccionId
        };
    }
    async restaurarContenido(tipo, id, usuario, ip) {
        const { cursoSeccionId, tabla } = await this.resolverObjetivoModeracion(tipo, id, usuario);
        await this.repository.restaurarContenido(tipo, id);
        await this.ctx.auditar("actualizar", tabla, id, usuario.id, {
            vigente: false
        }, {
            vigente: true
        }, ip);
        return {
            mensaje: _constants.MENSAJES_INTERACCION.CONTENIDO_RESTAURADO,
            cursoSeccionId
        };
    }
    async listarHistorialModeracion(cursoSeccionId, usuario) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
        if (!esDocente && !esDirectivo) throw new _common.ForbiddenException(_constants.MENSAJES_INTERACCION.SIN_ACCESO);
        return this.repository.listarHistorialModeracion(cursoSeccionId);
    }
    async resolverObjetivoModeracion(tipo, id, usuario) {
        let cursoSeccionId;
        let tabla;
        if (tipo === "publicacion") {
            const p = await this.repository.obtenerPublicacion(id);
            if (!p) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
            cursoSeccionId = p.cursoSeccionId;
            tabla = "publicaciones_aula";
        } else if (tipo === "comentario") {
            const c = await this.repository.obtenerComentario(id);
            if (!c) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.COMENTARIO_NO_ENCONTRADO);
            const p = await this.repository.obtenerPublicacion(c.publicacionId);
            if (!p) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
            cursoSeccionId = p.cursoSeccionId;
            tabla = "comentarios_publicacion";
        } else {
            const m = await this.repository.obtenerMensajeChat(id);
            if (!m) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.MENSAJE_NO_ENCONTRADO);
            cursoSeccionId = m.cursoSeccionId;
            tabla = "mensajes_chat";
        }
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        if (!await this.ctx.esDocenteDelCurso(curso, usuario)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_INTERACCION.SOLO_DOCENTE_MODERA);
        }
        return {
            cursoSeccionId,
            tabla
        };
    }
    constructor(repository, ctx){
        this.repository = repository;
        this.ctx = ctx;
    }
};

//# sourceMappingURL=aula-moderacion.helper.js.map