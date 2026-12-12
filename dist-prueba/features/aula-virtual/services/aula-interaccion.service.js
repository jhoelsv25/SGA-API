"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaInteraccionService", {
    enumerable: true,
    get: function() {
        return AulaInteraccionService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
const _aulacontextohelper = require("./aula-contexto.helper");
const _aulainteraccionnotificacioneshelper = require("./aula-interaccion-notificaciones.helper");
const _aulamoderacionhelper = require("./aula-moderacion.helper");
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
let AulaInteraccionService = class AulaInteraccionService {
    // ── Muro del curso ───────────────────────────────────────────────────────
    async listarPublicacionesMuro(cursoSeccionId, usuario) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario, true);
        return this.repository.listarPublicacionesMuro(cursoSeccionId, false, usuario.id);
    }
    async crearPublicacion(cursoSeccionId, dto, usuario, archivoOArchivos, ip) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario);
        await this.ctx.verificarAnioAbierto(cursoSeccionId);
        const archivos = (0, _utils.normalizarArchivosSubidos)(archivoOArchivos);
        const enlaces = (0, _utils.parsearEnlacesAdjuntos)(dto.enlacesAdjuntos, dto.enlaceAdjunto);
        const adjuntos = await this.guardarMultiplesAdjuntos(archivos, enlaces, []);
        const adjuntoUrl = adjuntos[0]?.url ?? null;
        const encuesta = this.parsearYValidarEncuesta(dto.encuesta);
        const validacionTexto = (0, _utils.validarTextoOAdjunto)(dto.contenido, adjuntos.length > 0 || Boolean(encuesta));
        if (!validacionTexto.valido) throw new _common.BadRequestException(validacionTexto.mensaje);
        const pub = await this.repository.crearPublicacion({
            cursoSeccionId,
            autorId: usuario.id,
            contenido: dto.contenido?.trim() || "",
            adjuntoUrl,
            ...adjuntos.length > 0 ? {
                adjuntos
            } : {},
            ...encuesta ? {
                encuesta
            } : {},
            fijada: false
        });
        await (0, _aulainteraccionnotificacioneshelper.avisarPublicacionMuro)(this.repository, this.notificaciones, curso, usuario.id, pub);
        await this.ctx.auditar("crear", "publicaciones_aula", pub.id, usuario.id, null, {
            contenido: pub.contenido,
            adjuntoUrl,
            totalAdjuntos: adjuntos.length
        }, ip);
        return pub;
    }
    async editarPublicacion(id, dto, usuario, archivoOArchivos, ip) {
        const pub = await this.repository.obtenerPublicacion(id);
        if (!pub) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);
        if (pub.autorId !== usuario.id) {
            throw new _common.ForbiddenException(_constants.MENSAJES_INTERACCION.SOLO_AUTOR_EDITA);
        }
        if (!(0, _utils.estaDentroDePlazoEdicion)(pub.creadoEn)) {
            throw new _common.BadRequestException(_constants.MENSAJES_INTERACCION.EDICION_FUERA_DE_PLAZO);
        }
        const { adjuntosFinales, adjuntoUrl, actualizoAdjuntos } = await this.resolverAdjuntosEdicion(pub, dto, archivoOArchivos);
        const nuevoContenido = dto.contenido !== undefined ? dto.contenido.trim() : pub.contenido;
        const validacionTexto = (0, _utils.validarTextoOAdjunto)(nuevoContenido, adjuntosFinales.length > 0 || Boolean(adjuntoUrl));
        if (!validacionTexto.valido) throw new _common.BadRequestException(validacionTexto.mensaje);
        const pubEditada = await this.repository.actualizarPublicacion(id, {
            contenido: nuevoContenido,
            adjuntoUrl,
            ...actualizoAdjuntos ? {
                adjuntos: adjuntosFinales
            } : {}
        });
        await this.ctx.auditar("actualizar", "publicaciones_aula", id, usuario.id, {
            contenido: pub.contenido,
            adjuntoUrl: pub.adjuntoUrl
        }, {
            contenido: pubEditada.contenido,
            adjuntoUrl: pubEditada.adjuntoUrl
        }, ip);
        return pubEditada;
    }
    async fijarPublicacion(id, dto, usuario, ip) {
        const pub = await this.repository.obtenerPublicacion(id);
        if (!pub) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
        if (!await this.ctx.esDocenteDelCurso(curso, usuario)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_INTERACCION.SOLO_DOCENTE_FIJA);
        }
        const pubActualizada = await this.repository.fijarPublicacion(id, dto.fijada);
        await this.ctx.auditar("actualizar", "publicaciones_aula", id, usuario.id, {
            fijada: pub.fijada
        }, {
            fijada: dto.fijada
        }, ip);
        return pubActualizada;
    }
    async votarEncuesta(publicacionId, dto, usuario, ip) {
        const pub = await this.repository.obtenerPublicacion(publicacionId, usuario.id);
        if (!pub || !pub.vigente) {
            throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        }
        if (!pub.encuesta) {
            throw new _common.BadRequestException("Esta publicación no tiene una encuesta.");
        }
        if (pub.encuesta.cerrada) {
            throw new _common.BadRequestException("La encuesta ya fue cerrada.");
        }
        const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario);
        await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);
        const existeOpcion = pub.encuesta.opciones.some((o)=>o.id === dto.opcionId);
        if (!existeOpcion) {
            throw new _common.BadRequestException("La opción seleccionada no pertenece a la encuesta.");
        }
        const actualizada = await this.repository.votarEncuesta(publicacionId, usuario.id, dto.opcionId);
        await this.ctx.auditar("actualizar", "publicaciones_aula", publicacionId, usuario.id, null, {
            accion: "votar_encuesta",
            opcionId: dto.opcionId
        }, ip);
        return actualizada;
    }
    async cerrarEncuesta(publicacionId, dto, usuario, ip) {
        const pub = await this.repository.obtenerPublicacion(publicacionId, usuario.id);
        if (!pub || !pub.vigente) {
            throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        }
        if (!pub.encuesta) {
            throw new _common.BadRequestException("Esta publicación no tiene una encuesta.");
        }
        const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
        if (!await this.ctx.esDocenteDelCurso(curso, usuario)) {
            throw new _common.ForbiddenException("Solo el docente del aula puede cerrar o reabrir encuestas.");
        }
        const actualizada = await this.repository.cerrarEncuesta(publicacionId, dto.cerrada, usuario.id);
        await this.ctx.auditar("actualizar", "publicaciones_aula", publicacionId, usuario.id, {
            encuestaCerrada: pub.encuesta.cerrada
        }, {
            encuestaCerrada: dto.cerrada
        }, ip);
        return actualizada;
    }
    parsearYValidarEncuesta(raw) {
        if (!raw || !raw.trim()) return null;
        let parsed;
        try {
            parsed = JSON.parse(raw);
        } catch  {
            throw new _common.BadRequestException("El formato de la encuesta no es válido.");
        }
        if (!parsed || typeof parsed !== "object") {
            throw new _common.BadRequestException("El formato de la encuesta no es válido.");
        }
        const obj = parsed;
        const pregunta = typeof obj.pregunta === "string" ? obj.pregunta.trim() : "";
        if (pregunta.length < 3 || pregunta.length > 250) {
            throw new _common.BadRequestException("La pregunta de la encuesta debe tener entre 3 y 250 caracteres.");
        }
        if (!Array.isArray(obj.opciones)) {
            throw new _common.BadRequestException("La encuesta debe incluir entre 2 y 6 opciones.");
        }
        const opcionesLimpias = obj.opciones.map((o)=>typeof o === "string" ? o.trim() : "").filter((o)=>o.length > 0);
        const unicas = Array.from(new Set(opcionesLimpias));
        if (unicas.length < 2 || unicas.length > 6) {
            throw new _common.BadRequestException("La encuesta debe tener entre 2 y 6 opciones distintas.");
        }
        return {
            pregunta,
            cerrada: false,
            opciones: unicas.map((texto, idx)=>({
                    id: `opt_${idx + 1}`,
                    texto
                }))
        };
    }
    // ── Comentarios del muro ─────────────────────────────────────────────────
    async listarComentarios(publicacionId, usuario) {
        const pub = await this.repository.obtenerPublicacion(publicacionId);
        if (!pub) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
        const participante = await this.ctx.verificarParticipante(curso, usuario, true);
        const revisaOcultos = participante.esDocente || this.ctx.esRolDeSeguimiento(usuario);
        if (!pub.vigente && !revisaOcultos) {
            throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        }
        return this.repository.listarComentarios(publicacionId, false);
    }
    async crearComentario(publicacionId, dto, usuario, ip) {
        const pub = await this.repository.obtenerPublicacion(publicacionId);
        if (!pub) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario);
        await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);
        if (!pub.vigente) {
            throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
        }
        const validacionTexto = (0, _utils.validarTextoOAdjunto)(dto.contenido, false);
        if (!validacionTexto.valido) throw new _common.BadRequestException(validacionTexto.mensaje);
        const comentario = await this.repository.crearComentario({
            publicacionId,
            autorId: usuario.id,
            contenido: dto.contenido.trim()
        });
        await (0, _aulainteraccionnotificacioneshelper.avisarComentarioMuro)(this.repository, this.notificaciones, curso, pub, usuario, comentario);
        await this.ctx.auditar("crear", "comentarios_publicacion", comentario.id, usuario.id, null, {
            contenido: comentario.contenido
        }, ip);
        return {
            ...comentario,
            cursoSeccionId: pub.cursoSeccionId
        };
    }
    async editarComentario(id, dto, usuario, ip) {
        const com = await this.repository.obtenerComentario(id);
        if (!com) throw new _common.NotFoundException(_constants.MENSAJES_INTERACCION.COMENTARIO_NO_ENCONTRADO);
        const pub = await this.repository.obtenerPublicacion(com.publicacionId);
        if (pub) await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);
        if (com.autorId !== usuario.id) {
            throw new _common.ForbiddenException(_constants.MENSAJES_INTERACCION.SOLO_AUTOR_EDITA);
        }
        if (!(0, _utils.estaDentroDePlazoEdicion)(com.creadoEn)) {
            throw new _common.BadRequestException(_constants.MENSAJES_INTERACCION.EDICION_FUERA_DE_PLAZO);
        }
        const validacionTexto = (0, _utils.validarTextoOAdjunto)(dto.contenido, false);
        if (!validacionTexto.valido) throw new _common.BadRequestException(validacionTexto.mensaje);
        const comEditado = await this.repository.actualizarComentario(id, {
            contenido: dto.contenido.trim()
        });
        await this.ctx.auditar("actualizar", "comentarios_publicacion", id, usuario.id, {
            contenido: com.contenido
        }, {
            contenido: comEditado.contenido
        }, ip);
        return pub ? {
            ...comEditado,
            cursoSeccionId: pub.cursoSeccionId
        } : comEditado;
    }
    // ── Chat grupal del curso ────────────────────────────────────────────────
    async listarMensajesChat(cursoSeccionId, usuario) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario, true);
        const mensajes = await this.repository.listarMensajesChat(cursoSeccionId, false);
        await this.repository.actualizarUltimaLecturaChat(cursoSeccionId, usuario.id);
        return mensajes;
    }
    async enviarMensajeChat(cursoSeccionId, dto, usuario, archivo) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario);
        await this.ctx.verificarAnioAbierto(cursoSeccionId);
        const adjuntoUrl = await this.guardarAdjuntoChat(archivo, dto.enlaceAdjunto);
        const validacionTexto = (0, _utils.validarTextoOAdjunto)(dto.mensaje, Boolean(adjuntoUrl));
        if (!validacionTexto.valido) throw new _common.BadRequestException(validacionTexto.mensaje);
        const msg = await this.repository.enviarMensajeChat({
            cursoSeccionId,
            emisorId: usuario.id,
            contenido: dto.mensaje?.trim() || "",
            adjuntoUrl
        });
        await this.repository.actualizarUltimaLecturaChat(cursoSeccionId, usuario.id);
        return msg;
    }
    async obtenerMensajesNoLeidosChat(cursoSeccionId, usuario) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario, true);
        return {
            noLeidos: await this.repository.contarMensajesNoLeidosChat(cursoSeccionId, usuario.id)
        };
    }
    async marcarChatLeido(cursoSeccionId, usuario) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.verificarParticipante(curso, usuario, true);
        await this.repository.actualizarUltimaLecturaChat(cursoSeccionId, usuario.id);
        return {
            ok: true
        };
    }
    // ── Moderación docente ───────────────────────────────────────────────────
    ocultarContenido(tipo, id, dto, usuario, ip) {
        return this.moderacion.ocultarContenido(tipo, id, dto, usuario, ip);
    }
    restaurarContenido(tipo, id, usuario, ip) {
        return this.moderacion.restaurarContenido(tipo, id, usuario, ip);
    }
    listarHistorialModeracion(cursoSeccionId, usuario) {
        return this.moderacion.listarHistorialModeracion(cursoSeccionId, usuario);
    }
    // ── Persistencia de adjuntos ─────────────────────────────────────────────
    async resolverAdjuntosEdicion(pub, dto, archivoOArchivos) {
        const archivos = (0, _utils.normalizarArchivosSubidos)(archivoOArchivos);
        const existentes = (0, _utils.obtenerAdjuntosDePublicacion)(pub);
        const usaMultiAdjunto = dto.adjuntosConservados !== undefined || dto.enlacesAdjuntos !== undefined || archivos.length > 1;
        if (usaMultiAdjunto) {
            const conservados = dto.adjuntosConservados !== undefined ? (0, _utils.parsearAdjuntosConservados)(dto.adjuntosConservados, existentes) : existentes;
            const enlacesNuevos = (0, _utils.parsearEnlacesAdjuntos)(dto.enlacesAdjuntos, dto.enlaceAdjunto);
            const finales = await this.guardarMultiplesAdjuntos(archivos, enlacesNuevos, conservados);
            return {
                adjuntosFinales: finales,
                adjuntoUrl: finales[0]?.url ?? null,
                actualizoAdjuntos: true
            };
        }
        const cambiaEnlace = dto.enlaceAdjunto !== undefined && dto.enlaceAdjunto !== pub.adjuntoUrl;
        if (archivos.length === 1 || cambiaEnlace) {
            const nuevos = await this.guardarMultiplesAdjuntos(archivos, (0, _utils.parsearEnlacesAdjuntos)(undefined, dto.enlaceAdjunto), []);
            return {
                adjuntosFinales: nuevos,
                adjuntoUrl: nuevos[0]?.url ?? null,
                actualizoAdjuntos: true
            };
        }
        return {
            adjuntosFinales: existentes,
            adjuntoUrl: pub.adjuntoUrl,
            actualizoAdjuntos: false
        };
    }
    async guardarMultiplesAdjuntos(archivos, enlaces, conservados) {
        (0, _utils.validarLimitesAdjuntosMuro)(archivos.length, conservados.length + archivos.length + enlaces.length);
        const nuevosArchivos = [];
        for (const archivo of archivos){
            (0, _utils.validarArchivoInteraccion)(archivo);
            const guardado = await this.ctx.guardarArchivoLocal(_constants.CARPETA_INTERACCION, archivo, true);
            nuevosArchivos.push({
                tipo: "archivo",
                url: guardado.url,
                nombre: archivo.originalname
            });
        }
        const urlsExistentes = new Set(conservados.map((a)=>a.url));
        const nuevosEnlaces = enlaces.filter((url)=>!urlsExistentes.has(url)).map((url)=>({
                tipo: "enlace",
                url
            }));
        return [
            ...conservados,
            ...nuevosArchivos,
            ...nuevosEnlaces
        ];
    }
    async guardarAdjuntoChat(archivo, enlace) {
        if (archivo) {
            (0, _utils.validarArchivoInteraccion)(archivo);
            const guardado = await this.ctx.guardarArchivoLocal(_constants.CARPETA_INTERACCION, archivo, true);
            return guardado.url;
        }
        const direccion = enlace?.trim();
        if (!direccion) return null;
        if (!(0, _utils.esEnlaceValido)(direccion)) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.ENLACE_INVALIDO);
        }
        return direccion;
    }
    constructor(repository, aniosService, anioLectivoCls, notificaciones, auditService, contexto){
        this.repository = repository;
        this.notificaciones = notificaciones;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
        this.moderacion = new _aulamoderacionhelper.AulaModeracionHelper(repository, this.ctx);
    }
};
AulaInteraccionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aulacontextohelper.AulaContextoHelper === "undefined" ? Object : _aulacontextohelper.AulaContextoHelper
    ])
], AulaInteraccionService);

//# sourceMappingURL=aula-interaccion.service.js.map