"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesNotasService", {
    enumerable: true,
    get: function() {
        return ObservacionesNotasService;
    }
});
const _common = require("@nestjs/common");
const _utils = require("../../marcaciones/utils");
const _constants = require("../constants");
const _utils1 = require("../utils");
const _observacionescomunservice = require("./observaciones-comun.service");
const _observacionesejecucionhelper = require("./observaciones-ejecucion.helper");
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
let ObservacionesNotasService = class ObservacionesNotasService {
    get repo() {
        return this.comun.repository;
    }
    async detalle(id, actor) {
        const obs = await this.comun.cargar(id);
        (0, _observacionesejecucionhelper.exigirNoEvaluado)(actor, obs);
        const contenido = await this.comun.instrumentoDe(obs);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const [notas, califs, histCalifs, compromisos, histComp, cambios, archivos, comentario] = await Promise.all([
            this.repo.notas(id),
            this.repo.calificacionesVigentes(id),
            this.repo.historialCalificaciones(id),
            this.repo.compromisosVigentes(id),
            this.repo.historialCompromisos(id),
            this.repo.cambios(id),
            this.repo.archivos(id),
            this.repo.comentarioDe(id)
        ]);
        return {
            observacion: {
                ...obs,
                vencida: obs.estado === "programada" && obs.fecha < hoy
            },
            instrumento: contenido,
            notas,
            calificaciones: califs.map((c)=>this.comun.calificacionConDescripcion(c, contenido)),
            historialCalificaciones: histCalifs,
            compromisos: compromisos.map((c)=>(0, _observacionesejecucionhelper.conVencimiento)(c, hoy)),
            historialCompromisos: histComp,
            cambios,
            archivos,
            comentario
        };
    }
    async iniciar(id, dto, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        (0, _observacionesejecucionhelper.exigirEstado)(obs, "programada", _constants.MENSAJES_OBSERVACION.SOLO_PROGRAMADA);
        this.comun.exigirBimestreAbierto(obs.periodoEstado);
        if (obs.fecha !== (0, _utils.ahoraEnColegio)().fecha) {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.SOLO_EL_DIA);
        }
        await this.repo.actualizar(id, {
            estado: "en_observacion",
            horaInicioReal: dto.horaInicio,
            estudiantesPresentes: dto.estudiantesPresentes
        });
        await this.comun.auditar(actor, "actualizar", "observaciones_aula", id, {
            estado: "en_observacion",
            horaInicio: dto.horaInicio
        }, {
            estado: obs.estado
        });
        const contenido = await this.comun.instrumentoDe(obs);
        return {
            observacion: await this.comun.cargar(id),
            fichaDeNotas: contenido.desempenos
        };
    }
    async obsConNotasAbiertas(id, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        (0, _observacionesejecucionhelper.exigirEstado)(obs, "en_observacion", _constants.MENSAJES_OBSERVACION.NOTAS_NO_ABIERTAS);
        this.comun.exigirBimestreAbierto(obs.periodoEstado);
        return obs;
    }
    async registrarNota(id, dto, actor) {
        await this.obsConNotasAbiertas(id, actor);
        (0, _observacionesejecucionhelper.exigirDesempeno)(dto.desempeno);
        if (!(0, _utils1.notaEsValida)(dto.texto)) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.NOTA_VACIA);
        const nota = await this.repo.agregarNota({
            observacionId: id,
            desempeno: dto.desempeno,
            aspecto: dto.aspecto?.trim() || undefined,
            texto: dto.texto.trim(),
            horaAproximada: dto.horaAproximada
        });
        await this.comun.auditar(actor, "crear", "observaciones_aula_notas", nota.id, {
            observacionId: id,
            desempeno: dto.desempeno
        });
        return {
            nota
        };
    }
    async editarNota(id, notaId, dto, actor) {
        await this.obsConNotasAbiertas(id, actor);
        const nota = await this.repo.obtenerNota(notaId);
        if (!nota || nota.observacionId !== id) {
            throw new _common.NotFoundException(_constants.MENSAJES_OBSERVACION.NO_ENCONTRADA);
        }
        if (!(0, _utils1.notaEsValida)(dto.texto)) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.NOTA_VACIA);
        await this.repo.editarNota(notaId, dto.texto.trim());
        await this.comun.auditar(actor, "actualizar", "observaciones_aula_notas", notaId, {
            texto: dto.texto.trim()
        }, {
            texto: nota.texto
        });
        return {
            nota: await this.repo.obtenerNota(notaId)
        };
    }
    async cerrarNotas(id, dto, actor) {
        const obs = await this.obsConNotasAbiertas(id, actor);
        const inicio = obs.horaInicioReal ?? obs.horaInicioProgramada;
        const minutos = (0, _utils1.minutosEntre)(inicio, dto.horaFin);
        if (minutos <= 0) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.HORA_FIN_INVALIDA);
        if ((0, _utils1.duracionFueraDeRango)(minutos) && !dto.confirmarDuracion) {
            // Avisa pero permite guardar con la confirmación del observador.
            throw new _common.ConflictException({
                message: (0, _constants.mensajeDuracionFuera)(minutos),
                requiereConfirmacion: true,
                minutos
            });
        }
        await this.repo.cerrarNotas(id, dto.horaFin, minutos);
        await this.comun.auditar(actor, "actualizar", "observaciones_aula", id, {
            estado: "notas_cerradas",
            minutos
        }, {
            estado: obs.estado
        });
        return {
            observacion: await this.comun.cargar(id),
            mensaje: _constants.MENSAJES_OBSERVACION.NOTAS_CERRADAS,
            advertenciaDuracion: (0, _utils1.duracionFueraDeRango)(minutos) ? (0, _constants.mensajeDuracionFuera)(minutos) : null
        };
    }
    async obsParaCalificar(id, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        if (obs.estado === "programada" || obs.estado === "en_observacion") {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.CERRAR_NOTAS_PRIMERO);
        }
        if (obs.estado === "calificada" || obs.estado === "retroalimentada") {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.YA_CALIFICADA);
        }
        if (obs.estado !== "notas_cerradas") {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.NO_CALIFICABLE);
        }
        return obs;
    }
    /** Ficha de calificación: notas del desempeño y descripción de los niveles (no incluye al docente). */ async fichaCalificacion(id, actor) {
        const obs = await this.obsParaCalificar(id, actor);
        const contenido = await this.comun.instrumentoDe(obs);
        const [notas, califs] = await Promise.all([
            this.repo.notas(id),
            this.repo.calificacionesVigentes(id)
        ]);
        return {
            observacion: obs,
            desempenos: contenido.desempenos.map((d)=>{
                const guardada = califs.find((c)=>c.desempeno === d.numero);
                return {
                    ...d,
                    notas: notas.filter((n)=>n.desempeno === d.numero),
                    calificacion: guardada ? this.comun.calificacionConDescripcion(guardada, contenido) : null
                };
            })
        };
    }
    async calificar(id, desempeno, dto, actor) {
        const obs = await this.obsParaCalificar(id, actor);
        (0, _observacionesejecucionhelper.exigirDesempeno)(desempeno);
        const fundamento = dto.fundamento?.trim();
        if (!fundamento) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.FUNDAMENTO);
        await this.repo.guardarBorrador(id, desempeno, dto.nivel, fundamento, actor.id);
        const [notas, califs, contenido] = await Promise.all([
            this.repo.notas(id),
            this.repo.calificacionesVigentes(id),
            this.comun.instrumentoDe(obs)
        ]);
        const propias = notas.filter((n)=>n.desempeno === desempeno);
        const guardada = califs.find((c)=>c.desempeno === desempeno);
        return {
            calificacion: guardada ? this.comun.calificacionConDescripcion(guardada, contenido) : null,
            notas: propias,
            advertencia: propias.length === 0 ? _constants.MENSAJES_OBSERVACION.SIN_EVIDENCIAS : null
        };
    }
    async cerrarCalificacion(id, actor) {
        const obs = await this.obsParaCalificar(id, actor);
        const califs = await this.repo.calificacionesVigentes(id);
        if (califs.length < _constants.CANTIDAD_DESEMPENOS) {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.CALIFICACION_INCOMPLETA);
        }
        await this.repo.actualizar(id, {
            estado: "calificada",
            calificadaEn: new Date().toISOString()
        });
        await this.comun.auditar(actor, "actualizar", "observaciones_aula", id, {
            estado: "calificada"
        }, {
            estado: obs.estado
        });
        const contenido = await this.comun.instrumentoDe(obs);
        return {
            observacion: await this.comun.cargar(id),
            // Cinco niveles con su etiqueta; sin nota global (P-66).
            resumen: califs.map((c)=>this.comun.calificacionConDescripcion(c, contenido))
        };
    }
    async corregirCalificacion(id, desempeno, dto, actor) {
        const obs = await this.comun.cargar(id);
        (0, _observacionesejecucionhelper.exigirCorrector)(actor, obs);
        (0, _observacionesejecucionhelper.exigirDesempeno)(desempeno);
        if (obs.estado !== "calificada" && obs.estado !== "retroalimentada") {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.NO_CALIFICABLE);
        }
        const motivo = dto.motivo?.trim();
        if (!motivo) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.MOTIVO_CAMBIO);
        const vigente = (await this.repo.calificacionesVigentes(id)).find((c)=>c.desempeno === desempeno);
        if (!vigente) throw new _common.NotFoundException(_constants.MENSAJES_OBSERVACION.NO_ENCONTRADA);
        const nivel = dto.nivel ?? vigente.nivel;
        const fundamento = dto.fundamento?.trim() || vigente.fundamento;
        if (nivel === vigente.nivel && fundamento === vigente.fundamento) {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.SIN_CAMBIOS);
        }
        const version = await this.repo.nuevaVersionCalificacion(vigente, {
            nivel,
            fundamento
        }, motivo, actor.id);
        await this.comun.auditar(actor, "actualizar", "observaciones_aula_calificaciones", vigente.id, {
            desempeno,
            nivel,
            version,
            motivo
        }, {
            nivel: vigente.nivel,
            version: vigente.version
        });
        // Si el docente ya podía verla, se le avisa del cambio.
        if (obs.estado === "retroalimentada") {
            await this.comun.notificarDocente(obs.docenteId, "Se corrigió la calificación de su observación", `Se corrigió el desempeño ${desempeno}. Motivo: ${motivo}`, id, true);
        }
        return {
            mensaje: (0, _constants.mensajeNuevaVersion)(version),
            version
        };
    }
    constructor(comun){
        this.comun = comun;
    }
};
ObservacionesNotasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _observacionescomunservice.ObservacionesComunService === "undefined" ? Object : _observacionescomunservice.ObservacionesComunService
    ])
], ObservacionesNotasService);

//# sourceMappingURL=observaciones-notas.service.js.map