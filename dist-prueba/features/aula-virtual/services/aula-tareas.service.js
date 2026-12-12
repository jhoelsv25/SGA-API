"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaTareasService", {
    enumerable: true,
    get: function() {
        return AulaTareasService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _fechalimautil = require("../../../common/utils/fecha-lima.util");
const _aniosservice = require("../../anio-escolar/anios.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
const _aulacontextohelper = require("./aula-contexto.helper");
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
let AulaTareasService = class AulaTareasService {
    async subirAdjuntoTarea(usuario, cursoSeccionId, archivo) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (!archivo) {
            throw new _common.BadRequestException("Seleccione un archivo para adjuntar.");
        }
        const guardado = await this.ctx.guardarArchivoLocal(_constants.CARPETA_MATERIALES, archivo);
        return {
            tipo: "archivo",
            url: guardado.url,
            nombre: guardado.archivoNombre ?? archivo.originalname,
            tamanoBytes: guardado.archivoTamanoBytes ?? archivo.size
        };
    }
    async crearTarea(usuario, cursoSeccionId, dto) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const intentosMaximos = dto.tipo === "trabajo" || dto.tipo === "proyecto" ? 1 : dto.intentosMaximos ?? 1;
        if (dto.publicar) {
            const val = (0, _utils.validarPublicacionTarea)({
                tipo: dto.tipo,
                fechaLimite: dto.fechaLimite,
                preguntas: dto.preguntas?.map((p, idx)=>({
                        id: p.id ?? `temp-${idx}`,
                        tipo: p.tipo,
                        puntaje: p.puntaje,
                        enunciado: p.enunciado,
                        orden: p.orden,
                        opciones: p.opciones
                    }))
            }, new Date().toISOString());
            if (!val.valida) throw new _common.BadRequestException(val.error);
        }
        let periodoId = dto.periodoId;
        if (!periodoId && dto.unidadId) {
            const unidad = await this.ctx.requerirUnidad(dto.unidadId);
            periodoId = unidad.periodoId ?? undefined;
        }
        if (!periodoId) {
            const per = await this.ctx.periodoEnCursoDelAnio();
            periodoId = per.id;
        }
        const tarea = await this.repository.crearTarea({
            cursoSeccionId,
            periodoId,
            unidadId: dto.unidadId,
            sesionClaseId: dto.sesionClaseId,
            titulo: dto.titulo.trim(),
            instrucciones: dto.instrucciones?.trim() || null,
            adjuntos: dto.adjuntos ?? [],
            tipo: dto.tipo,
            fechaLimite: dto.fechaLimite,
            permiteEntregaTardia: dto.permiteEntregaTardia ?? false,
            intentosMaximos,
            limiteTiempoMinutos: dto.limiteTiempoMinutos ?? null,
            calculoNotaIntentos: dto.calculoNotaIntentos ?? "mas_alta",
            revelarRespuestas: dto.revelarRespuestas ?? "al_terminar_intentos",
            tiposArchivo: dto.tiposArchivo ?? null,
            estado: dto.publicar ? "publicada" : "borrador"
        });
        if (dto.preguntas && dto.preguntas.length > 0) {
            await this.repository.guardarPreguntasTarea(tarea.id, this.mapearPreguntas(dto.preguntas));
        }
        if (dto.publicar) {
            const publicada = await this.repository.publicarTarea(tarea.id, new Date().toISOString());
            await this.avisarAEstudiantesTarea(curso, publicada);
            await this.ctx.auditar("actualizar", "tareas", tarea.id, usuario.id, null, {
                estado: "publicada"
            });
            return {
                mensaje: _constants.MENSAJES_TAREA.PUBLICADA,
                tarea: await this.armarTarea(publicada, usuario)
            };
        }
        await this.ctx.auditar("crear", "tareas", tarea.id, usuario.id, null, {
            titulo: tarea.titulo
        });
        return {
            mensaje: "Tarea guardada como borrador.",
            tarea: await this.armarTarea(tarea, usuario)
        };
    }
    async publicarTarea(usuario, tareaId) {
        const tareaConP = await this.repository.findTarea(tareaId);
        if (!tareaConP) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tareaConP.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const val = (0, _utils.validarPublicacionTarea)({
            tipo: tareaConP.tipo,
            fechaLimite: tareaConP.fechaLimite,
            preguntas: tareaConP.preguntas
        }, new Date().toISOString());
        if (!val.valida) throw new _common.BadRequestException(val.error);
        const publicada = await this.repository.publicarTarea(tareaId, new Date().toISOString());
        await this.avisarAEstudiantesTarea(curso, publicada);
        await this.ctx.auditar("actualizar", "tareas", tareaId, usuario.id, {
            estado: tareaConP.estado
        }, {
            estado: "publicada"
        });
        return {
            mensaje: _constants.MENSAJES_TAREA.PUBLICADA,
            tarea: await this.armarTarea(publicada, usuario)
        };
    }
    async actualizarTarea(usuario, tareaId, dto) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (tarea.estado === "cerrada") {
            throw new _common.BadRequestException("La tarea está cerrada y no se puede modificar.");
        }
        const tipoEfectivo = tarea.estado === "borrador" && dto.tipo ? dto.tipo : tarea.tipo;
        const fechaLimiteEfectiva = dto.fechaLimite ?? tarea.fechaLimite;
        const debePublicar = Boolean(dto.publicar && tarea.estado === "borrador");
        if (debePublicar) {
            const preguntasValidar = dto.preguntas ? dto.preguntas.map((p, idx)=>({
                    id: p.id ?? `temp-${idx}`,
                    tipo: p.tipo,
                    puntaje: p.puntaje,
                    enunciado: p.enunciado,
                    orden: p.orden,
                    opciones: p.opciones
                })) : tarea.preguntas;
            const val = (0, _utils.validarPublicacionTarea)({
                tipo: tipoEfectivo,
                fechaLimite: fechaLimiteEfectiva,
                preguntas: preguntasValidar
            }, new Date().toISOString());
            if (!val.valida) throw new _common.BadRequestException(val.error);
        }
        const actualizada = await this.repository.actualizarTarea(tareaId, {
            titulo: dto.titulo?.trim(),
            instrucciones: dto.instrucciones?.trim(),
            adjuntos: dto.adjuntos,
            tipo: tarea.estado === "borrador" ? dto.tipo : undefined,
            unidadId: dto.unidadId,
            fechaLimite: dto.fechaLimite,
            permiteEntregaTardia: dto.permiteEntregaTardia,
            intentosMaximos: dto.intentosMaximos,
            limiteTiempoMinutos: dto.limiteTiempoMinutos,
            calculoNotaIntentos: dto.calculoNotaIntentos,
            revelarRespuestas: dto.revelarRespuestas,
            tiposArchivo: dto.tiposArchivo
        });
        if (dto.preguntas) {
            await this.repository.guardarPreguntasTarea(tareaId, this.mapearPreguntas(dto.preguntas));
        }
        if (debePublicar) {
            const publicada = await this.repository.publicarTarea(tareaId, new Date().toISOString());
            await this.avisarAEstudiantesTarea(curso, publicada);
            await this.ctx.auditar("actualizar", "tareas", tareaId, usuario.id, {
                estado: tarea.estado
            }, {
                estado: "publicada",
                titulo: publicada.titulo
            });
            return {
                mensaje: _constants.MENSAJES_TAREA.PUBLICADA,
                tarea: await this.armarTarea(publicada, usuario)
            };
        }
        await this.ctx.auditar("actualizar", "tareas", tareaId, usuario.id, null, {
            titulo: actualizada.titulo
        });
        return {
            mensaje: "Tarea actualizada.",
            tarea: await this.armarTarea(actualizada, usuario)
        };
    }
    async cerrarTarea(usuario, tareaId, dto) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const ahora = new Date().toISOString();
        const cerrada = await this.repository.cerrarTarea(tareaId, ahora);
        if (dto?.asignarCeroSinEntrega) {
            const estudiantes = await this.repository.listarEstudiantesDeSeccion?.(curso.seccionId) ?? [];
            for (const est of estudiantes){
                const entregas = await this.repository.findEntregasDeEstudiante?.(tareaId, est.matriculaId) ?? [];
                // Una entrega devuelta sí se entregó: no recibe 0 automático.
                const entrego = entregas.some((e)=>[
                        "entregada",
                        "calificada",
                        "devuelta"
                    ].includes(e.estado));
                if (!entrego) {
                    const previa = entregas[entregas.length - 1];
                    const sinContenido = !previa?.texto && !previa?.archivoUrl && !previa?.enlaceUrl && !previa?.respuestas;
                    await this.repository.guardarEntrega?.({
                        tareaId,
                        matriculaId: est.matriculaId,
                        intento: previa?.intento ?? 1,
                        entregadaEn: ahora,
                        // La tabla exige contenido en toda entrega calificada.
                        texto: sinContenido ? _constants.MENSAJES_TAREA.SIN_ENTREGA_AL_CIERRE : undefined,
                        estado: "calificada",
                        nota: 0,
                        retroalimentacion: _constants.MENSAJES_TAREA.SIN_ENTREGA_AL_CIERRE,
                        calificadaPorId: usuario.id,
                        calificadaEn: ahora
                    });
                }
            }
        }
        return {
            mensaje: dto?.asignarCeroSinEntrega ? "Tarea cerrada y nota 0 asignada a quienes no entregaron." : "Tarea cerrada.",
            tarea: await this.armarTarea(cerrada, usuario)
        };
    }
    async eliminarTarea(usuario, tareaId) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        await this.repository.eliminarTarea(tareaId);
        return {
            mensaje: "Tarea eliminada."
        };
    }
    async listarTareas(usuario, cursoSeccionId, filtro) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esAdmin = this.ctx.esRolDeSeguimiento(usuario);
        const soloPublicadas = !(esDocente || esAdmin);
        let matriculaId;
        if (usuario.role === "Estudiante") {
            const mat = await this.repository.findMatriculaDeEstudiante(curso.seccionId, usuario.personaId);
            if (!mat) throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
            matriculaId = mat.id;
        } else if (usuario.role === "Apoderado") {
            matriculaId = await this.ctx.resolverHijoApoderado(usuario.personaId, curso.seccionId, filtro.estudianteId);
        } else if (!esDocente && !esAdmin) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        const tareas = await this.repository.listarTareas(cursoSeccionId, {
            soloPublicadas,
            unidadId: filtro.unidadId,
            periodoId: filtro.periodoId
        });
        return Promise.all(tareas.map((t)=>this.armarTarea(t, usuario, matriculaId)));
    }
    async obtenerDetalleTarea(usuario, tareaId, estudiantePersonaId) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esAdmin = this.ctx.esRolDeSeguimiento(usuario);
        if (!esDocente && !esAdmin && tarea.estado === "borrador") {
            throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        }
        const matriculaId = await this.matriculaDelDetalle(usuario, curso.seccionId, esDocente || esAdmin, estudiantePersonaId);
        return this.armarTarea(tarea, usuario, matriculaId);
    }
    /**
   * Matrícula cuya entrega acompaña al detalle (RF-016, «Quién ve qué»): el estudiante, solo la suya;
   * el apoderado, la de su hijo; el docente del curso y los roles de seguimiento, la que pidan.
   * Cualquier otra persona no accede a la tarea.
   */ async matriculaDelDetalle(usuario, seccionId, supervisaElCurso, estudiantePersonaId) {
        if (supervisaElCurso) {
            if (!estudiantePersonaId) return undefined;
            const consultada = await this.repository.findMatriculaDeEstudiante(seccionId, estudiantePersonaId);
            return consultada?.id;
        }
        if (usuario.role === "Apoderado") {
            return this.ctx.resolverHijoApoderado(usuario.personaId, seccionId, estudiantePersonaId);
        }
        const propia = usuario.role === "Estudiante" ? await this.repository.findMatriculaDeEstudiante(seccionId, usuario.personaId) : null;
        if (!propia) throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        return propia.id;
    }
    mapearPreguntas(preguntas) {
        return preguntas.map((p, idx)=>({
                enunciado: p.enunciado.trim(),
                tipo: p.tipo,
                puntaje: p.puntaje,
                orden: p.orden ?? idx + 1,
                opciones: p.opciones?.map((o, oIdx)=>({
                        texto: o.texto.trim(),
                        esCorrecta: o.esCorrecta,
                        orden: o.orden ?? oIdx + 1
                    }))
            }));
    }
    async armarTarea(tarea, usuario, matriculaId) {
        const tareaConP = await this.repository.findTarea(tarea.id);
        let miEntrega = null;
        let intentosRestantes = tarea.intentosMaximos;
        let entregas = [];
        if (matriculaId) {
            entregas = await this.repository.findEntregasDeEstudiante(tarea.id, matriculaId);
            intentosRestantes = Math.max(0, tarea.intentosMaximos - entregas.length);
            const activa = entregas[entregas.length - 1];
            if (activa) miEntrega = activa;
        }
        let preguntas = tareaConP?.preguntas;
        if (preguntas && (usuario?.role === "Estudiante" || usuario?.role === "Apoderado")) {
            if (!(0, _utils.puedeVerRespuestasCorrectas)(tarea, entregas)) {
                if (miEntrega) miEntrega = (0, _utils.ocultarCalificacionPorPregunta)(miEntrega);
                preguntas = preguntas.map((p)=>({
                        ...p,
                        opciones: p.opciones.map((o)=>({
                                id: o.id,
                                texto: o.texto,
                                orden: o.orden,
                                esCorrecta: false
                            }))
                    }));
            }
        }
        return {
            id: tarea.id,
            cursoSeccionId: tarea.cursoSeccionId,
            periodoId: tarea.periodoId,
            unidadId: tarea.unidadId,
            sesionClaseId: tarea.sesionClaseId,
            titulo: tarea.titulo,
            instrucciones: tarea.instrucciones,
            adjuntos: tarea.adjuntos ?? [],
            tipo: tarea.tipo,
            puntajeMaximo: tarea.puntajeMaximo,
            publicadaEn: tarea.publicadaEn,
            fechaLimite: tarea.fechaLimite,
            permiteEntregaTardia: tarea.permiteEntregaTardia,
            intentosMaximos: tarea.intentosMaximos,
            limiteTiempoMinutos: tarea.limiteTiempoMinutos,
            calculoNotaIntentos: tarea.calculoNotaIntentos,
            revelarRespuestas: tarea.revelarRespuestas,
            tiposArchivo: tarea.tiposArchivo,
            estado: tarea.estado,
            preguntas,
            miEntrega,
            intentosRestantes
        };
    }
    async avisarAEstudiantesTarea(curso, tarea) {
        const destinatarios = await this.repository.usuariosEstudiantesDeSeccion(curso.seccionId, curso.anioAcademicoId);
        await Promise.all(destinatarios.map((usuarioId)=>this.notificaciones.enviar({
                usuarioId,
                titulo: `Nueva tarea en ${curso.cursoNombre}`,
                mensaje: `Se publicó la tarea «${tarea.titulo}». Fecha límite: ${(0, _utils.formatearFecha)((0, _fechalimautil.fechaHoyLima)(tarea.fechaLimite))}.`,
                tipo: "informacion",
                enlaceUrl: `/admin/aula-virtual/${curso.id}?tab=tareas&tareaId=${tarea.id}`
            })));
    }
    constructor(repository, aniosService, anioLectivoCls, notificaciones, auditService, contexto){
        this.repository = repository;
        this.notificaciones = notificaciones;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaTareasService = _ts_decorate([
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
], AulaTareasService);

//# sourceMappingURL=aula-tareas.service.js.map