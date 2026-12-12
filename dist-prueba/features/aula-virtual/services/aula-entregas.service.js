"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaEntregasService", {
    enumerable: true,
    get: function() {
        return AulaEntregasService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _instanteutcutil = require("../../../common/utils/instante-utc.util");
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
let AulaEntregasService = class AulaEntregasService {
    async iniciarIntentoExamen(usuario, tareaId) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        if (tarea.estado !== "publicada") {
            throw new _common.BadRequestException("La tarea no está disponible para resolver.");
        }
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        const matricula = await this.repository.findMatriculaDeEstudiante(curso.seccionId, usuario.personaId);
        if (!matricula) throw new _common.ForbiddenException("No está matriculado en este curso.");
        const entregas = await this.repository.findEntregasDeEstudiante(tareaId, matricula.id);
        const enProgreso = entregas.find((e)=>e.estado === "en_progreso");
        if (enProgreso) {
            return {
                mensaje: "Continuando intento en progreso.",
                intento: (0, _utils.ocultarCalificacionPorPregunta)(enProgreso)
            };
        }
        if (entregas.length >= tarea.intentosMaximos) {
            throw new _common.BadRequestException(_constants.MENSAJES_TAREA.SIN_INTENTOS);
        }
        const nuevoIntento = await this.repository.guardarEntrega({
            tareaId,
            matriculaId: matricula.id,
            intento: entregas.length + 1,
            estado: "en_progreso",
            iniciadoEn: new Date().toISOString()
        });
        return {
            mensaje: "Intento iniciado.",
            intento: nuevoIntento
        };
    }
    async guardarProgresoIntento(usuario, tareaId, respuestas) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        const matricula = await this.repository.findMatriculaDeEstudiante(curso.seccionId, usuario.personaId);
        if (!matricula) throw new _common.ForbiddenException("No está matriculado.");
        const activa = await this.repository.findEntregaActiva(tareaId, matricula.id);
        if (!activa || activa.estado !== "en_progreso") {
            throw new _common.BadRequestException("No tiene un intento en progreso.");
        }
        const guardada = await this.repository.guardarEntrega({
            tareaId,
            matriculaId: matricula.id,
            intento: activa.intento,
            respuestas,
            estado: "en_progreso"
        });
        return {
            mensaje: "Progreso guardado.",
            entrega: (0, _utils.ocultarCalificacionPorPregunta)(guardada)
        };
    }
    async entregarTarea(usuario, tareaId, dto, archivo) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        if (tarea.estado !== "publicada") {
            throw new _common.BadRequestException("La tarea no está disponible para entregas.");
        }
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        const matricula = await this.repository.findMatriculaDeEstudiante(curso.seccionId, usuario.personaId);
        if (!matricula) throw new _common.ForbiddenException("No está matriculado en este curso.");
        const ahora = new Date().toISOString();
        const pasadaLimite = (0, _instanteutcutil.esPosterior)(ahora, tarea.fechaLimite);
        if (pasadaLimite && !tarea.permiteEntregaTardia) {
            throw new _common.BadRequestException(_constants.MENSAJES_TAREA.FUERA_DE_PLAZO);
        }
        const esTardia = pasadaLimite;
        let archivoUrl = null;
        let archivoNombre = null;
        let archivoTamanoBytes = null;
        if (archivo) {
            if (!(0, _utils.validarExtensionArchivo)(archivo.originalname, tarea.tiposArchivo)) {
                throw new _common.BadRequestException(_constants.MENSAJES_TAREA.FORMATO_NO_PERMITIDO);
            }
            const guardado = await this.ctx.guardarArchivoLocal(_constants.CARPETA_MATERIALES, archivo);
            archivoUrl = guardado.url;
            archivoNombre = guardado.archivoNombre;
            archivoTamanoBytes = guardado.archivoTamanoBytes;
        }
        const enlaceUrl = dto.enlaceUrl?.trim() || null;
        if (enlaceUrl && !(0, _utils.esEnlaceValido)(enlaceUrl)) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.ENLACE_INVALIDO);
        }
        if (tarea.tipo === "trabajo" || tarea.tipo === "proyecto") {
            const entregaExistente = await this.repository.findEntregaActiva(tareaId, matricula.id);
            if (entregaExistente && entregaExistente.estado === "calificada") {
                throw new _common.BadRequestException(_constants.MENSAJES_TAREA.ENTREGA_YA_CALIFICADA);
            }
            const entrega = await this.repository.guardarEntrega({
                tareaId,
                matriculaId: matricula.id,
                intento: 1,
                entregadaEn: ahora,
                texto: dto.texto ?? null,
                enlaceUrl,
                // Sin archivo nuevo se conserva el que ya estaba entregado.
                archivoUrl: archivoUrl ?? entregaExistente?.archivoUrl ?? null,
                archivoNombre: archivoUrl ? archivoNombre : entregaExistente?.archivoNombre ?? null,
                archivoTamanoBytes: archivoUrl ? archivoTamanoBytes : entregaExistente?.archivoTamanoBytes ?? null,
                esTardia,
                estado: "entregada"
            });
            await this.repository.registrarActividad?.({
                matriculaId: matricula.id,
                materialId: null,
                tareaId,
                accion: "completo"
            });
            const mensaje = esTardia ? _constants.MENSAJES_TAREA.ENTREGA_TARDIA : _constants.MENSAJES_TAREA.ENTREGA_ENVIADA;
            return {
                mensaje,
                entrega
            };
        }
        const entregasPrevias = await this.repository.findEntregasDeEstudiante(tareaId, matricula.id);
        const intentoEnProgreso = entregasPrevias.find((e)=>e.estado === "en_progreso");
        const intentoNumero = intentoEnProgreso ? intentoEnProgreso.intento : entregasPrevias.length + 1;
        if (intentoNumero > tarea.intentosMaximos) {
            throw new _common.BadRequestException(_constants.MENSAJES_TAREA.SIN_INTENTOS);
        }
        let tiempoAgotado = false;
        if (tarea.limiteTiempoMinutos && intentoEnProgreso) {
            const ms = new Date(ahora).getTime() - Date.parse((0, _instanteutcutil.isoDeInstanteUtc)(intentoEnProgreso.iniciadoEn));
            if (ms > tarea.limiteTiempoMinutos * 60 * 1000) tiempoAgotado = true;
        }
        const evaluacion = (0, _utils.evaluarIntentoPreguntas)(tarea.preguntas, dto.respuestas || {});
        const restantes = Math.max(0, tarea.intentosMaximos - intentoNumero);
        const verCorrectas = (0, _utils.puedeVerRespuestasCorrectas)(tarea, [
            ...entregasPrevias.filter((e)=>e.intento !== intentoNumero),
            {
                estado: "entregada"
            }
        ]);
        const paraElEstudiante = (guardada)=>verCorrectas ? guardada : (0, _utils.ocultarCalificacionPorPregunta)(guardada);
        if (evaluacion.todasCerradas) {
            const entrega = await this.repository.guardarEntrega({
                tareaId,
                matriculaId: matricula.id,
                intento: intentoNumero,
                entregadaEn: ahora,
                respuestas: evaluacion.respuestasDetalle,
                esTardia,
                estado: "calificada",
                nota: evaluacion.notaVigesimal,
                calificadaEn: ahora
            });
            await this.repository.registrarActividad?.({
                matriculaId: matricula.id,
                materialId: null,
                tareaId,
                accion: "completo"
            });
            const mensaje = tiempoAgotado ? _constants.MENSAJES_TAREA.TIEMPO_AGOTADO : _constants.MENSAJES_TAREA.INTENTO_CALIFICADO(evaluacion.notaVigesimal.toFixed(2), restantes);
            return {
                mensaje,
                entrega: paraElEstudiante(entrega),
                nota: evaluacion.notaVigesimal,
                intentosRestantes: restantes
            };
        }
        const entrega = await this.repository.guardarEntrega({
            tareaId,
            matriculaId: matricula.id,
            intento: intentoNumero,
            entregadaEn: ahora,
            respuestas: evaluacion.respuestasDetalle,
            esTardia,
            estado: "entregada"
        });
        await this.repository.registrarActividad?.({
            matriculaId: matricula.id,
            materialId: null,
            tareaId,
            accion: "completo"
        });
        const mensaje = tiempoAgotado ? _constants.MENSAJES_TAREA.TIEMPO_AGOTADO : "Tu entrega fue enviada. Pendiente de calificación de preguntas abiertas.";
        return {
            mensaje,
            entrega: paraElEstudiante(entrega),
            intentosRestantes: restantes
        };
    }
    async listarEntregasDeTarea(usuario, tareaId) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
        if (!esDocente && !esDirectivo) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.AULA_AJENA);
        }
        return this.repository.findEntregasDeTarea(tareaId);
    }
    async calificarEntrega(usuario, entregaId, dto) {
        const entrega = await this.repository.findEntrega(entregaId);
        if (!entrega) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.ENTREGA_NO_ENCONTRADA);
        const tarea = await this.repository.findTarea(entrega.tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (tarea.periodoId) {
            this.ctx.exigirBimestreAbierto(await this.ctx.requerirPeriodo(tarea.periodoId));
        }
        if (dto.devolver) {
            if (!dto.retroalimentacion || !dto.retroalimentacion.trim()) {
                throw new _common.BadRequestException(_constants.MENSAJES_TAREA.MOTIVO_DEVOLUCION_REQUERIDO);
            }
            const devuelta = await this.repository.devolverEntrega(entregaId, dto.retroalimentacion.trim(), usuario.id);
            await this.avisarAlEstudiante(entrega.matriculaId, curso.id, tarea.id, {
                titulo: `Entrega devuelta en ${curso.cursoNombre}`,
                mensaje: `El docente devolvió tu entrega de «${tarea.titulo}»: ${dto.retroalimentacion.trim()}`,
                tipo: "alerta"
            });
            return {
                mensaje: "Entrega devuelta para corrección.",
                entrega: devuelta
            };
        }
        let notaFinal = dto.nota;
        let respuestasActualizadas = entrega.respuestas;
        if (dto.calificacionesPreguntas && Object.keys(dto.calificacionesPreguntas).length > 0) {
            let sumaPtsObtenidos = 0;
            let sumaPtsPosibles = 0;
            const dictRespuestas = {
                ...entrega.respuestas || {}
            };
            for (const p of tarea.preguntas){
                const ptsPregunta = p.puntaje || 1;
                sumaPtsPosibles += ptsPregunta;
                if (p.tipo === "respuesta_corta") {
                    const califAbierta = dto.calificacionesPreguntas[p.id];
                    const pts = califAbierta ? califAbierta.puntajeObtenido : 0;
                    if (!Number.isFinite(pts) || pts < 0 || pts > ptsPregunta) {
                        throw new _common.BadRequestException(_constants.MENSAJES_TAREA.PUNTAJE_FUERA_DE_RANGO(ptsPregunta));
                    }
                    sumaPtsObtenidos += pts;
                    const prev = dictRespuestas[p.id] || {};
                    dictRespuestas[p.id] = {
                        ...prev,
                        puntajeObtenido: pts,
                        calificada: true,
                        comentario: califAbierta?.comentario
                    };
                } else {
                    const cerrada = dictRespuestas[p.id];
                    sumaPtsObtenidos += cerrada?.puntajeObtenido || 0;
                }
            }
            respuestasActualizadas = dictRespuestas;
            notaFinal = sumaPtsPosibles > 0 ? Number((sumaPtsObtenidos / sumaPtsPosibles * 20).toFixed(2)) : 0;
        }
        if (notaFinal === undefined || notaFinal === null || notaFinal < 0 || notaFinal > 20) {
            throw new _common.BadRequestException(_constants.MENSAJES_TAREA.NOTA_FUERA_DE_RANGO);
        }
        const calificada = await this.repository.calificarEntrega(entregaId, {
            nota: notaFinal,
            retroalimentacion: dto.retroalimentacion?.trim() ?? null,
            calificadaPorId: usuario.id,
            calificadaEn: new Date().toISOString(),
            respuestas: respuestasActualizadas
        });
        await this.avisarAlEstudiante(entrega.matriculaId, curso.id, tarea.id, {
            titulo: `Tarea calificada en ${curso.cursoNombre}`,
            mensaje: `Tu entrega de «${tarea.titulo}» fue calificada con ${notaFinal.toFixed(2)}.`,
            tipo: "informacion"
        });
        return {
            mensaje: "Entrega calificada exitosamente.",
            entrega: calificada
        };
    }
    async calificarDirecto(usuario, tareaId, dto) {
        const tarea = await this.repository.findTarea(tareaId);
        if (!tarea) throw new _common.NotFoundException(_constants.MENSAJES_TAREA.TAREA_NO_ENCONTRADA);
        const curso = await this.ctx.requerirCurso(tarea.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (tarea.periodoId) {
            this.ctx.exigirBimestreAbierto(await this.ctx.requerirPeriodo(tarea.periodoId));
        }
        if (dto.nota < 0 || dto.nota > 20) {
            throw new _common.BadRequestException(_constants.MENSAJES_TAREA.NOTA_FUERA_DE_RANGO);
        }
        const entregaExistente = await this.repository.findEntregaActiva(tareaId, dto.matriculaId);
        const ahora = new Date().toISOString();
        const calificada = entregaExistente ? await this.repository.calificarEntrega(entregaExistente.id, {
            nota: dto.nota,
            retroalimentacion: dto.retroalimentacion?.trim() ?? null,
            calificadaPorId: usuario.id,
            calificadaEn: ahora
        }) : await this.repository.guardarEntrega({
            tareaId,
            matriculaId: dto.matriculaId,
            intento: 1,
            iniciadoEn: ahora,
            entregadaEn: ahora,
            texto: "Calificación manual directa / Entrega física",
            estado: "calificada",
            nota: dto.nota,
            retroalimentacion: dto.retroalimentacion?.trim() ?? null,
            calificadaPorId: usuario.id,
            calificadaEn: ahora
        });
        await this.avisarAlEstudiante(dto.matriculaId, curso.id, tarea.id, {
            titulo: `Tarea calificada en ${curso.cursoNombre}`,
            mensaje: `Tu calificación en «${tarea.titulo}» fue registrada con nota ${dto.nota.toFixed(2)}.`,
            tipo: "informacion"
        });
        return {
            mensaje: "Calificación registrada exitosamente.",
            entrega: calificada
        };
    }
    /** La notificación va a la cuenta del estudiante, no a su ficha de estudiante. */ async avisarAlEstudiante(matriculaId, cursoSeccionId, tareaId, aviso) {
        const usuarioId = await this.repository.usuarioDeMatricula(matriculaId);
        if (!usuarioId) return;
        await this.notificaciones.enviar({
            usuarioId,
            ...aviso,
            enlaceUrl: `/admin/aula-virtual/${cursoSeccionId}?tab=tareas&tareaId=${tareaId}`
        });
    }
    constructor(repository, aniosService, anioLectivoCls, notificaciones, auditService, contexto){
        this.repository = repository;
        this.notificaciones = notificaciones;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaEntregasService = _ts_decorate([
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
], AulaEntregasService);

//# sourceMappingURL=aula-entregas.service.js.map