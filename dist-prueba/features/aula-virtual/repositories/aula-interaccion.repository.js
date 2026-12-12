"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaInteraccionRepository", {
    enumerable: true,
    get: function() {
        return AulaInteraccionRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _aulasharedhelper = require("./aula-shared.helper");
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
let AulaInteraccionRepository = class AulaInteraccionRepository {
    consultaPublicaciones(conteoSoloVigentes) {
        const comentariosCountSql = (0, _drizzleorm.sql)`(
      SELECT COUNT(*)::int FROM comentarios_publicacion cp
      WHERE cp.publicacion_id = ${_schema.publicacionesAula.id}
      ${conteoSoloVigentes ? (0, _drizzleorm.sql)`AND cp.vigente = true` : (0, _drizzleorm.sql)``}
    )`;
        return this.db.select({
            id: _schema.publicacionesAula.id,
            cursoSeccionId: _schema.publicacionesAula.cursoSeccionId,
            autorId: _schema.publicacionesAula.autorId,
            autorNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            autorRol: _aulasharedhelper.ROL_AUTOR_SQL,
            contenido: _schema.publicacionesAula.contenido,
            adjuntoUrl: _schema.publicacionesAula.adjuntoUrl,
            adjuntos: _schema.publicacionesAula.adjuntos,
            encuestaRaw: _schema.publicacionesAula.encuesta,
            fijada: _schema.publicacionesAula.fijada,
            vigente: _schema.publicacionesAula.vigente,
            creadoEn: (0, _drizzleorm.sql)`${_schema.publicacionesAula.creadoEn}::text`,
            actualizadoEn: (0, _drizzleorm.sql)`${_schema.publicacionesAula.actualizadoEn}::text`,
            ocultadoPorId: _schema.publicacionesAula.ocultadoPorId,
            ocultadoEn: (0, _drizzleorm.sql)`${_schema.publicacionesAula.ocultadoEn}::text`,
            motivoOcultamiento: _schema.publicacionesAula.motivoOcultamiento,
            comentariosCount: comentariosCountSql
        }).from(_schema.publicacionesAula).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.publicacionesAula.autorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId));
    }
    async hidratarEncuestas(filas, usuarioId) {
        const idsConEncuesta = filas.filter((f)=>Boolean(f.encuestaRaw)).map((f)=>f.id);
        const votos = idsConEncuesta.length > 0 ? await this.db.select({
            publicacionId: _schema.votosEncuestaMuro.publicacionId,
            usuarioId: _schema.votosEncuestaMuro.usuarioId,
            opcionId: _schema.votosEncuestaMuro.opcionId
        }).from(_schema.votosEncuestaMuro).where((0, _drizzleorm.inArray)(_schema.votosEncuestaMuro.publicacionId, idsConEncuesta)) : [];
        return filas.map(({ encuestaRaw, ...rest })=>{
            if (!encuestaRaw) return {
                ...rest,
                encuesta: null
            };
            const votosPub = votos.filter((v)=>v.publicacionId === rest.id);
            const conteoPorOpcion = new Map();
            let miVotoOpcionId = null;
            for (const v of votosPub){
                conteoPorOpcion.set(v.opcionId, (conteoPorOpcion.get(v.opcionId) ?? 0) + 1);
                if (usuarioId && v.usuarioId === usuarioId) {
                    miVotoOpcionId = v.opcionId;
                }
            }
            const encuesta = {
                pregunta: encuestaRaw.pregunta,
                cerrada: Boolean(encuestaRaw.cerrada),
                totalVotos: votosPub.length,
                miVotoOpcionId,
                opciones: encuestaRaw.opciones.map((o)=>({
                        id: o.id,
                        texto: o.texto,
                        votos: conteoPorOpcion.get(o.id) ?? 0
                    }))
            };
            return {
                ...rest,
                encuesta
            };
        });
    }
    async listarPublicacionesMuro(cursoSeccionId, verOcultos, usuarioId) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.publicacionesAula.cursoSeccionId, cursoSeccionId)
        ];
        if (!verOcultos) {
            condiciones.push((0, _drizzleorm.eq)(_schema.publicacionesAula.vigente, true));
        }
        const filas = await this.consultaPublicaciones(!verOcultos).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.desc)(_schema.publicacionesAula.fijada), (0, _drizzleorm.desc)(_schema.publicacionesAula.creadoEn));
        return this.hidratarEncuestas(filas, usuarioId);
    }
    async obtenerPublicacion(id, usuarioId) {
        const [fila] = await this.consultaPublicaciones(true).where((0, _drizzleorm.eq)(_schema.publicacionesAula.id, id)).limit(1);
        if (!fila) return null;
        const [hidratada] = await this.hidratarEncuestas([
            fila
        ], usuarioId);
        return hidratada ?? null;
    }
    async crearPublicacion(datos) {
        const [insertada] = await this.db.insert(_schema.publicacionesAula).values({
            cursoSeccionId: datos.cursoSeccionId,
            autorId: datos.autorId,
            contenido: datos.contenido ?? "",
            adjuntoUrl: datos.adjuntoUrl ?? datos.adjuntos?.[0]?.url ?? null,
            adjuntos: datos.adjuntos ?? [],
            encuesta: datos.encuesta ?? null,
            fijada: datos.fijada ?? false,
            vigente: true
        }).returning({
            id: _schema.publicacionesAula.id
        });
        const pub = await this.obtenerPublicacion(insertada.id, datos.autorId);
        if (!pub) throw new Error("Error al recuperar la publicación creada.");
        return pub;
    }
    async votarEncuesta(publicacionId, usuarioId, opcionId) {
        await this.db.insert(_schema.votosEncuestaMuro).values({
            publicacionId,
            usuarioId,
            opcionId
        }).onConflictDoUpdate({
            target: [
                _schema.votosEncuestaMuro.publicacionId,
                _schema.votosEncuestaMuro.usuarioId
            ],
            set: {
                opcionId,
                creadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }
        });
        const pub = await this.obtenerPublicacion(publicacionId, usuarioId);
        if (!pub) throw new Error("Publicación no encontrada tras votar.");
        return pub;
    }
    async cerrarEncuesta(publicacionId, cerrada, usuarioId) {
        await this.db.update(_schema.publicacionesAula).set({
            encuesta: (0, _drizzleorm.sql)`jsonb_set(${_schema.publicacionesAula.encuesta}, '{cerrada}', ${cerrada ? (0, _drizzleorm.sql)`'true'::jsonb` : (0, _drizzleorm.sql)`'false'::jsonb`})`,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.publicacionesAula.id, publicacionId));
        const pub = await this.obtenerPublicacion(publicacionId, usuarioId);
        if (!pub) throw new Error("Publicación no encontrada tras actualizar encuesta.");
        return pub;
    }
    async actualizarPublicacion(id, datos) {
        const valores = {
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        };
        if (datos.contenido !== undefined) valores.contenido = datos.contenido ?? "";
        if (datos.adjuntoUrl !== undefined) valores.adjuntoUrl = datos.adjuntoUrl;
        if (datos.adjuntos !== undefined) valores.adjuntos = datos.adjuntos;
        await this.db.update(_schema.publicacionesAula).set(valores).where((0, _drizzleorm.eq)(_schema.publicacionesAula.id, id));
        const pub = await this.obtenerPublicacion(id);
        if (!pub) throw new Error("Publicación no encontrada tras actualización.");
        return pub;
    }
    async obtenerAutoresComentariosDePublicacion(publicacionId) {
        const filas = await this.db.selectDistinct({
            autorId: _schema.comentariosPublicacion.autorId
        }).from(_schema.comentariosPublicacion).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.comentariosPublicacion.publicacionId, publicacionId), (0, _drizzleorm.eq)(_schema.comentariosPublicacion.vigente, true)));
        return filas.map((f)=>f.autorId);
    }
    async fijarPublicacion(id, fijada) {
        await this.db.update(_schema.publicacionesAula).set({
            fijada,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.publicacionesAula.id, id));
        const pub = await this.obtenerPublicacion(id);
        if (!pub) throw new Error("Publicación no encontrada tras fijar.");
        return pub;
    }
    consultaComentarios() {
        return this.db.select({
            id: _schema.comentariosPublicacion.id,
            publicacionId: _schema.comentariosPublicacion.publicacionId,
            autorId: _schema.comentariosPublicacion.autorId,
            autorNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            autorRol: _aulasharedhelper.ROL_AUTOR_SQL,
            contenido: _schema.comentariosPublicacion.contenido,
            vigente: _schema.comentariosPublicacion.vigente,
            creadoEn: (0, _drizzleorm.sql)`${_schema.comentariosPublicacion.creadoEn}::text`,
            actualizadoEn: (0, _drizzleorm.sql)`${_schema.comentariosPublicacion.actualizadoEn}::text`,
            ocultadoPorId: _schema.comentariosPublicacion.ocultadoPorId,
            ocultadoEn: (0, _drizzleorm.sql)`${_schema.comentariosPublicacion.ocultadoEn}::text`,
            motivoOcultamiento: _schema.comentariosPublicacion.motivoOcultamiento
        }).from(_schema.comentariosPublicacion).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.comentariosPublicacion.autorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId));
    }
    async listarComentarios(publicacionId, verOcultos) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.comentariosPublicacion.publicacionId, publicacionId)
        ];
        if (!verOcultos) {
            condiciones.push((0, _drizzleorm.eq)(_schema.comentariosPublicacion.vigente, true));
        }
        return this.consultaComentarios().where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.asc)(_schema.comentariosPublicacion.creadoEn));
    }
    async obtenerComentario(id) {
        const [fila] = await this.consultaComentarios().where((0, _drizzleorm.eq)(_schema.comentariosPublicacion.id, id)).limit(1);
        return fila ?? null;
    }
    async crearComentario(datos) {
        const [insertado] = await this.db.insert(_schema.comentariosPublicacion).values({
            publicacionId: datos.publicacionId,
            autorId: datos.autorId,
            contenido: datos.contenido,
            vigente: true
        }).returning({
            id: _schema.comentariosPublicacion.id
        });
        const com = await this.obtenerComentario(insertado.id);
        if (!com) throw new Error("Error al recuperar comentario creado.");
        return com;
    }
    async actualizarComentario(id, datos) {
        await this.db.update(_schema.comentariosPublicacion).set({
            contenido: datos.contenido,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.comentariosPublicacion.id, id));
        const com = await this.obtenerComentario(id);
        if (!com) throw new Error("Comentario no encontrado tras actualización.");
        return com;
    }
    consultaMensajesChat() {
        return this.db.select({
            id: _schema.mensajesChat.id,
            cursoSeccionId: _schema.mensajesChat.cursoSeccionId,
            emisorId: _schema.mensajesChat.emisorId,
            emisorNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            emisorRol: _aulasharedhelper.ROL_AUTOR_SQL,
            contenido: _schema.mensajesChat.contenido,
            adjuntoUrl: _schema.mensajesChat.adjuntoUrl,
            vigente: _schema.mensajesChat.vigente,
            enviadoEn: (0, _drizzleorm.sql)`${_schema.mensajesChat.enviadoEn}::text`,
            actualizadoEn: (0, _drizzleorm.sql)`${_schema.mensajesChat.actualizadoEn}::text`,
            ocultadoPorId: _schema.mensajesChat.ocultadoPorId,
            ocultadoEn: (0, _drizzleorm.sql)`${_schema.mensajesChat.ocultadoEn}::text`,
            motivoOcultamiento: _schema.mensajesChat.motivoOcultamiento
        }).from(_schema.mensajesChat).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.mensajesChat.emisorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId));
    }
    async listarMensajesChat(cursoSeccionId, verOcultos, limite = 100) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.mensajesChat.cursoSeccionId, cursoSeccionId),
            (0, _drizzleorm.isNull)(_schema.mensajesChat.eliminadoEn)
        ];
        if (!verOcultos) {
            condiciones.push((0, _drizzleorm.eq)(_schema.mensajesChat.vigente, true));
        }
        // Los últimos mensajes, devueltos en orden de envío.
        const recientes = await this.consultaMensajesChat().where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.desc)(_schema.mensajesChat.enviadoEn)).limit(limite);
        return recientes.reverse();
    }
    async obtenerMensajeChat(id) {
        const [fila] = await this.consultaMensajesChat().where((0, _drizzleorm.eq)(_schema.mensajesChat.id, id)).limit(1);
        return fila ?? null;
    }
    async enviarMensajeChat(datos) {
        const [insertado] = await this.db.insert(_schema.mensajesChat).values({
            cursoSeccionId: datos.cursoSeccionId,
            emisorId: datos.emisorId,
            receptorId: null,
            contenido: datos.contenido,
            adjuntoUrl: datos.adjuntoUrl ?? null,
            vigente: true
        }).returning({
            id: _schema.mensajesChat.id
        });
        const msg = await this.obtenerMensajeChat(insertado.id);
        if (!msg) throw new Error("Error al recuperar el mensaje de chat creado.");
        return msg;
    }
    async actualizarUltimaLecturaChat(cursoSeccionId, usuarioId, fecha = new Date()) {
        const fechaSql = fecha.toISOString();
        await this.db.insert(_schema.chatLecturas).values({
            cursoSeccionId,
            usuarioId,
            ultimoLeidoEn: fechaSql
        }).onConflictDoUpdate({
            target: [
                _schema.chatLecturas.cursoSeccionId,
                _schema.chatLecturas.usuarioId
            ],
            set: {
                ultimoLeidoEn: fechaSql
            }
        });
    }
    async contarMensajesNoLeidosChat(cursoSeccionId, usuarioId) {
        const [lectura] = await this.db.select({
            ultimoLeidoEn: _schema.chatLecturas.ultimoLeidoEn
        }).from(_schema.chatLecturas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.chatLecturas.cursoSeccionId, cursoSeccionId), (0, _drizzleorm.eq)(_schema.chatLecturas.usuarioId, usuarioId))).limit(1);
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.mensajesChat.cursoSeccionId, cursoSeccionId),
            (0, _drizzleorm.eq)(_schema.mensajesChat.vigente, true),
            (0, _drizzleorm.isNull)(_schema.mensajesChat.eliminadoEn),
            (0, _drizzleorm.sql)`${_schema.mensajesChat.emisorId} <> ${usuarioId}`
        ];
        if (lectura?.ultimoLeidoEn) {
            condiciones.push((0, _drizzleorm.sql)`${_schema.mensajesChat.enviadoEn} > ${lectura.ultimoLeidoEn}`);
        }
        const [resultado] = await this.db.select({
            total: (0, _drizzleorm.sql)`COUNT(*)::int`
        }).from(_schema.mensajesChat).where((0, _drizzleorm.and)(...condiciones));
        return resultado?.total ?? 0;
    }
    async ocultarContenido(tipo, id, ocultadoPorId, motivo) {
        const valores = {
            vigente: false,
            ocultadoPorId,
            ocultadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            motivoOcultamiento: motivo
        };
        if (tipo === "publicacion") {
            await this.db.update(_schema.publicacionesAula).set(valores).where((0, _drizzleorm.eq)(_schema.publicacionesAula.id, id));
        } else if (tipo === "comentario") {
            await this.db.update(_schema.comentariosPublicacion).set(valores).where((0, _drizzleorm.eq)(_schema.comentariosPublicacion.id, id));
        } else {
            await this.db.update(_schema.mensajesChat).set(valores).where((0, _drizzleorm.eq)(_schema.mensajesChat.id, id));
        }
    }
    async restaurarContenido(tipo, id) {
        const valores = {
            vigente: true,
            ocultadoPorId: null,
            ocultadoEn: null,
            motivoOcultamiento: null
        };
        if (tipo === "publicacion") {
            await this.db.update(_schema.publicacionesAula).set(valores).where((0, _drizzleorm.eq)(_schema.publicacionesAula.id, id));
        } else if (tipo === "comentario") {
            await this.db.update(_schema.comentariosPublicacion).set(valores).where((0, _drizzleorm.eq)(_schema.comentariosPublicacion.id, id));
        } else {
            await this.db.update(_schema.mensajesChat).set(valores).where((0, _drizzleorm.eq)(_schema.mensajesChat.id, id));
        }
    }
    async listarHistorialModeracion(cursoSeccionId) {
        const ocultadoPorNombreSql = (0, _drizzleorm.sql)`TRIM(p_oc.apellido_paterno || ' ' || COALESCE(p_oc.apellido_materno, '') || ', ' || p_oc.nombres)`;
        const [pubs, coms, chats] = await Promise.all([
            this.db.select({
                id: _schema.publicacionesAula.id,
                tipo: (0, _drizzleorm.sql)`'publicacion'`,
                cursoSeccionId: _schema.publicacionesAula.cursoSeccionId,
                contenido: _schema.publicacionesAula.contenido,
                adjuntoUrl: _schema.publicacionesAula.adjuntoUrl,
                autorNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
                ocultadoPorNombre: ocultadoPorNombreSql,
                ocultadoEn: (0, _drizzleorm.sql)`${_schema.publicacionesAula.ocultadoEn}::text`,
                motivoOcultamiento: (0, _drizzleorm.sql)`COALESCE(${_schema.publicacionesAula.motivoOcultamiento}, '')`
            }).from(_schema.publicacionesAula).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.publicacionesAula.autorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).innerJoin((0, _drizzleorm.sql)`usuarios u_oc`, (0, _drizzleorm.sql)`u_oc.id = ${_schema.publicacionesAula.ocultadoPorId}`).innerJoin((0, _drizzleorm.sql)`personas p_oc`, (0, _drizzleorm.sql)`p_oc.id = u_oc.persona_id`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.publicacionesAula.cursoSeccionId, cursoSeccionId), (0, _drizzleorm.eq)(_schema.publicacionesAula.vigente, false))),
            this.db.select({
                id: _schema.comentariosPublicacion.id,
                tipo: (0, _drizzleorm.sql)`'comentario'`,
                cursoSeccionId: _schema.publicacionesAula.cursoSeccionId,
                contenido: _schema.comentariosPublicacion.contenido,
                adjuntoUrl: (0, _drizzleorm.sql)`NULL`,
                autorNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
                ocultadoPorNombre: ocultadoPorNombreSql,
                ocultadoEn: (0, _drizzleorm.sql)`${_schema.comentariosPublicacion.ocultadoEn}::text`,
                motivoOcultamiento: (0, _drizzleorm.sql)`COALESCE(${_schema.comentariosPublicacion.motivoOcultamiento}, '')`
            }).from(_schema.comentariosPublicacion).innerJoin(_schema.publicacionesAula, (0, _drizzleorm.eq)(_schema.publicacionesAula.id, _schema.comentariosPublicacion.publicacionId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.comentariosPublicacion.autorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).innerJoin((0, _drizzleorm.sql)`usuarios u_oc`, (0, _drizzleorm.sql)`u_oc.id = ${_schema.comentariosPublicacion.ocultadoPorId}`).innerJoin((0, _drizzleorm.sql)`personas p_oc`, (0, _drizzleorm.sql)`p_oc.id = u_oc.persona_id`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.publicacionesAula.cursoSeccionId, cursoSeccionId), (0, _drizzleorm.eq)(_schema.comentariosPublicacion.vigente, false))),
            this.db.select({
                id: _schema.mensajesChat.id,
                tipo: (0, _drizzleorm.sql)`'chat'`,
                cursoSeccionId: _schema.mensajesChat.cursoSeccionId,
                contenido: _schema.mensajesChat.contenido,
                adjuntoUrl: _schema.mensajesChat.adjuntoUrl,
                autorNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
                ocultadoPorNombre: ocultadoPorNombreSql,
                ocultadoEn: (0, _drizzleorm.sql)`${_schema.mensajesChat.ocultadoEn}::text`,
                motivoOcultamiento: (0, _drizzleorm.sql)`COALESCE(${_schema.mensajesChat.motivoOcultamiento}, '')`
            }).from(_schema.mensajesChat).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.mensajesChat.emisorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).innerJoin((0, _drizzleorm.sql)`usuarios u_oc`, (0, _drizzleorm.sql)`u_oc.id = ${_schema.mensajesChat.ocultadoPorId}`).innerJoin((0, _drizzleorm.sql)`personas p_oc`, (0, _drizzleorm.sql)`p_oc.id = u_oc.persona_id`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.mensajesChat.cursoSeccionId, cursoSeccionId), (0, _drizzleorm.eq)(_schema.mensajesChat.vigente, false)))
        ]);
        const combinado = [
            ...pubs,
            ...coms,
            ...chats
        ];
        combinado.sort((a, b)=>b.ocultadoEn > a.ocultadoEn ? 1 : -1);
        return combinado;
    }
    constructor(db){
        this.db = db;
    }
};
AulaInteraccionRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AulaInteraccionRepository);

//# sourceMappingURL=aula-interaccion.repository.js.map