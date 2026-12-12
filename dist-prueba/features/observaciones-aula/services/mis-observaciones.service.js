"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MisObservacionesService", {
    enumerable: true,
    get: function() {
        return MisObservacionesService;
    }
});
const _common = require("@nestjs/common");
const _utils = require("../../marcaciones/utils");
const _constants = require("../constants");
const _observacionescomunservice = require("./observaciones-comun.service");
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
let MisObservacionesService = class MisObservacionesService {
    get repo() {
        return this.comun.repository;
    }
    async docenteDe(actor) {
        const docente = await this.repo.obtenerDocenteDePersona(actor.personaId);
        if (!docente) throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
        return docente;
    }
    /** Aviso de una observación futura: fecha, hora, curso, sección y observador; sin notas ni niveles. */ aviso(o) {
        return {
            id: o.id,
            estado: o.estado,
            fecha: o.fecha,
            hora: o.horaInicioProgramada.slice(0, 5),
            curso: o.cursoNombre,
            grado: o.gradoNombre,
            seccion: o.seccionNombre,
            observador: o.observadorNombre,
            motivoCancelacion: o.motivoCancelacion
        };
    }
    async listar(actor) {
        const docente = await this.docenteDe(actor);
        const filas = await this.repo.listarDelDocente(docente.id);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const retroalimentadas = filas.filter((f)=>f.estado === "retroalimentada");
        const detalle = await Promise.all(retroalimentadas.map(async (o)=>{
            const contenido = await this.comun.instrumentoDe(o);
            const califs = await this.repo.calificacionesVigentes(o.id);
            return {
                id: o.id,
                fecha: o.fecha,
                curso: o.cursoNombre,
                grado: o.gradoNombre,
                seccion: o.seccionNombre,
                observador: o.observadorNombre,
                enteradoEn: o.enteradoEn,
                niveles: califs.map((c)=>this.comun.calificacionConDescripcion(c, contenido)),
                compromisos: (await this.repo.compromisosVigentes(o.id)).map((c)=>({
                        ...c,
                        vencido: c.estado === "pendiente" && c.fechaRevision < hoy
                    }))
            };
        }));
        return {
            proximas: filas.filter((f)=>f.estado === "programada").map((f)=>this.aviso(f)),
            retroalimentadas: detalle
        };
    }
    async detalle(id, actor) {
        const docente = await this.docenteDe(actor);
        const obs = await this.comun.cargar(id);
        if (obs.docenteId !== docente.id) {
            throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
        }
        if (obs.estado === "programada" || obs.estado === "cancelada") {
            return {
                observacion: this.aviso(obs)
            };
        }
        if (obs.estado !== "retroalimentada") {
            // Calificada pero sin retroalimentar (o aún en curso): no se muestran notas ni niveles.
            throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_VISIBLE);
        }
        const contenido = await this.comun.instrumentoDe(obs);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const [notas, califs, compromisos, comentario, limite] = await Promise.all([
            this.repo.notas(id),
            this.repo.calificacionesVigentes(id),
            this.repo.compromisosVigentes(id),
            this.repo.comentarioDe(id),
            this.comun.fechaLimiteComentario(obs)
        ]);
        // Solo la versión vigente; el historial de versiones no se muestra al docente.
        return {
            observacion: {
                ...this.aviso(obs),
                horaInicio: obs.horaInicioReal,
                horaFin: obs.horaFinReal,
                minutos: obs.minutosTotales,
                estudiantesPresentes: obs.estudiantesPresentes,
                reunion: {
                    fecha: obs.retroFecha,
                    horaInicio: obs.retroHoraInicio,
                    horaFin: obs.retroHoraFin,
                    resumen: obs.retroResumen
                },
                enteradoEn: obs.enteradoEn
            },
            evidencias: notas.map((n)=>({
                    desempeno: n.desempeno,
                    aspecto: n.aspecto,
                    texto: n.texto,
                    horaAproximada: n.horaAproximada
                })),
            calificaciones: califs.map((c)=>this.comun.calificacionConDescripcion(c, contenido)),
            compromisos: compromisos.map((c)=>({
                    compromisoId: c.compromisoId,
                    desempeno: c.desempeno,
                    descripcion: c.descripcion,
                    fechaRevision: c.fechaRevision,
                    estado: c.estado,
                    observacionCierre: c.observacionCierre,
                    vencido: c.estado === "pendiente" && c.fechaRevision < hoy
                })),
            comentario,
            fechaLimiteComentario: limite,
            puedeComentar: !comentario && limite !== null && hoy <= limite
        };
    }
    async propiaRetroalimentada(id, actor) {
        const docente = await this.docenteDe(actor);
        const obs = await this.comun.cargar(id);
        if (obs.docenteId !== docente.id) {
            throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
        }
        if (obs.estado !== "retroalimentada") {
            throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_VISIBLE);
        }
        return obs;
    }
    /** Acuse con fecha; un segundo «enterado» conserva la primera fecha. */ async enterado(id, actor) {
        const obs = await this.propiaRetroalimentada(id, actor);
        if (!obs.enteradoEn) {
            await this.repo.actualizar(id, {
                enteradoEn: new Date().toISOString()
            });
            await this.comun.auditar(actor, "actualizar", "observaciones_aula", id, {
                enterado: true
            });
        }
        return {
            observacion: await this.comun.cargar(id),
            mensaje: _constants.MENSAJES_OBSERVACION.ENTERADO
        };
    }
    /** Un solo comentario por observación, dentro del plazo; no modifica la calificación. */ async comentar(id, dto, actor) {
        const obs = await this.propiaRetroalimentada(id, actor);
        const texto = dto.texto?.trim();
        if (!texto) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.COMENTARIO_VACIO);
        if (await this.repo.comentarioDe(id)) {
            throw new _common.ConflictException(_constants.MENSAJES_OBSERVACION.COMENTARIO_REPETIDO);
        }
        const limite = await this.comun.fechaLimiteComentario(obs);
        if (limite && (0, _utils.ahoraEnColegio)().fecha > limite) {
            throw new _common.ForbiddenException((0, _constants.mensajePlazoVencido)(limite));
        }
        if (!await this.repo.crearComentario(id, texto, actor.id)) {
            throw new _common.ConflictException(_constants.MENSAJES_OBSERVACION.COMENTARIO_REPETIDO);
        }
        await this.comun.auditar(actor, "crear", "observaciones_aula_comentarios", id, {
            observacionId: id
        });
        await this.comun.notificarUsuario(obs.observadorUsuarioId, "El docente comentó su observación", `${obs.docenteApellido} dejó un comentario sobre la observación del ${obs.fecha.split("-").reverse().join("/")}.`, "informacion", id);
        return {
            comentario: await this.repo.comentarioDe(id),
            mensaje: _constants.MENSAJES_OBSERVACION.COMENTARIO_REGISTRADO
        };
    }
    constructor(comun){
        this.comun = comun;
    }
};
MisObservacionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _observacionescomunservice.ObservacionesComunService === "undefined" ? Object : _observacionescomunservice.ObservacionesComunService
    ])
], MisObservacionesService);

//# sourceMappingURL=mis-observaciones.service.js.map