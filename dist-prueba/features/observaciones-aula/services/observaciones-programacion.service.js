"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesProgramacionService", {
    enumerable: true,
    get: function() {
        return ObservacionesProgramacionService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _constants = require("../../../common/constants");
const _utils = require("../../marcaciones/utils");
const _constants1 = require("../constants");
const _utils1 = require("../utils");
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
let ObservacionesProgramacionService = class ObservacionesProgramacionService {
    get repo() {
        return this.comun.repository;
    }
    /** Validaciones y datos derivados que comparten programar y reprogramar. */ async resolverProgramacion(datos, actor, excluirObservacionId) {
        const docente = await this.repo.obtenerDocente(datos.docenteId);
        if (!docente) throw new _common.NotFoundException(_constants1.MENSAJES_OBSERVACION.DOCENTE_NO_ENCONTRADO);
        const cursoSeccion = await this.repo.obtenerCursoSeccion(datos.cursoSeccionId);
        if (!cursoSeccion || cursoSeccion.docenteId !== docente.id) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_HORARIO);
        }
        const observador = datos.observadorUsuarioId === actor.id ? {
            id: actor.id,
            personaId: actor.personaId,
            estado: "activo"
        } : await this.repo.obtenerUsuario(datos.observadorUsuarioId);
        if (!observador || observador.estado !== "activo") {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.OBSERVADOR_SIN_OPCION);
        }
        // Nadie observa su propia clase (una cuenta con dos roles, RF-002).
        if (observador.personaId === docente.personaId) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.OBSERVADOR_PROPIO);
        }
        if (datos.observadorUsuarioId !== actor.id && !await this.repo.usuarioTieneOpcion(observador.id, _constants.MENU_OBSERVACIONES_AULA)) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.OBSERVADOR_SIN_OPCION);
        }
        const periodo = await this.repo.periodoDeFecha(datos.fecha);
        if (!periodo) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_BIMESTRE);
        this.comun.exigirBimestreAbierto(periodo.estado);
        const anticipacion = await this.comun.anticipacionMinima();
        if ((0, _utils1.diasEntre)((0, _utils.ahoraEnColegio)().fecha, datos.fecha) < anticipacion) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.ANTICIPACION(anticipacion));
        }
        const bloques = await this.repo.bloquesDelCurso(datos.cursoSeccionId, (0, _utils1.diaSemanaIso)(datos.fecha));
        const horaPedida = datos.horaInicio?.slice(0, 5);
        const elegidos = horaPedida ? bloques.filter((b)=>b.horaInicio.slice(0, 5) === horaPedida) : bloques;
        if (elegidos.length === 0) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_HORARIO);
        if (elegidos.length > 1) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.HORARIO_AMBIGUO);
        const bloque = elegidos[0];
        const otras = await this.repo.observacionesDelObservador(observador.id, datos.fecha, excluirObservacionId);
        if (otras.some((o)=>(0, _utils1.intervalosSeCruzan)(o.horaInicio, o.horaFin, bloque.horaInicio, bloque.horaFin))) {
            throw new _common.ConflictException(_constants1.MENSAJES_OBSERVACION.CRUCE);
        }
        return {
            docente,
            periodo,
            bloque,
            observadorId: observador.id
        };
    }
    async programar(dto, actor, anteriorId = null) {
        const r = await this.resolverProgramacion({
            docenteId: dto.docenteId,
            cursoSeccionId: dto.cursoSeccionId,
            fecha: dto.fecha,
            horaInicio: dto.horaInicio,
            observadorUsuarioId: dto.observadorUsuarioId ?? actor.id,
            observacionAnteriorId: anteriorId
        }, actor);
        // La observación usa la versión vigente del instrumento al programarse (HU3).
        const instrumento = await this.repo.instrumentoVigente();
        if (!instrumento) throw new _common.ConflictException(_constants1.MENSAJES_OBSERVACION.SIN_INSTRUMENTO);
        const sesionId = await this.repo.sesionDeHorario(r.bloque.id, dto.fecha);
        const id = await this.repo.crear({
            docenteId: dto.docenteId,
            cursoSeccionId: dto.cursoSeccionId,
            horarioId: r.bloque.id,
            sesionClaseId: sesionId,
            periodoId: r.periodo.id,
            observadorUsuarioId: r.observadorId,
            instrumentoId: instrumento.id,
            observacionAnteriorId: anteriorId,
            fecha: dto.fecha,
            horaInicio: r.bloque.horaInicio,
            horaFin: r.bloque.horaFin,
            creadoPorId: actor.id
        });
        await this.comun.auditar(actor, "crear", "observaciones_aula", id, {
            docenteId: dto.docenteId,
            fecha: dto.fecha,
            observadorUsuarioId: r.observadorId,
            instrumentoId: instrumento.id,
            reobservacionDe: anteriorId
        });
        const mensaje = (0, _constants1.mensajeProgramada)(dto.fecha, r.bloque.horaInicio);
        const creada = await this.comun.cargar(id);
        await this.comun.notificarDocente(dto.docenteId, "Observación de aula programada", (0, _constants1.mensajeAvisoProgramada)(dto.fecha, r.bloque.horaInicio, creada.cursoNombre, creada.seccionNombre, creada.observadorNombre), id);
        return {
            observacion: creada,
            mensaje
        };
    }
    async reprogramar(id, dto, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        const motivo = dto.motivo?.trim();
        if (!motivo) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_MOTIVO);
        if (obs.estado !== "programada") {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SOLO_PROGRAMADA);
        }
        this.comun.exigirBimestreAbierto(obs.periodoEstado);
        const cursoSeccion = await this.repo.obtenerCursoSeccion(obs.cursoSeccionId);
        const r = await this.resolverProgramacion({
            docenteId: obs.docenteId,
            cursoSeccionId: cursoSeccion?.id ?? obs.cursoSeccionId,
            fecha: dto.fecha,
            horaInicio: dto.horaInicio,
            observadorUsuarioId: obs.observadorUsuarioId,
            observacionAnteriorId: obs.observacionAnteriorId
        }, actor, obs.id);
        const sesionId = await this.repo.sesionDeHorario(r.bloque.id, dto.fecha);
        await this.repo.registrarCambio({
            observacionId: obs.id,
            tipo: "reprogramacion",
            fechaAnterior: obs.fecha,
            horaAnterior: obs.horaInicioProgramada,
            fechaNueva: dto.fecha,
            horaNueva: r.bloque.horaInicio,
            motivo,
            usuarioId: actor.id
        });
        await this.repo.actualizar(obs.id, {
            fecha: dto.fecha,
            horarioId: r.bloque.id,
            sesionClaseId: sesionId,
            periodoId: r.periodo.id,
            horaInicioProgramada: r.bloque.horaInicio,
            horaFinProgramada: r.bloque.horaFin,
            avisadoEn: new Date().toISOString()
        });
        await this.comun.auditar(actor, "actualizar", "observaciones_aula", obs.id, {
            fecha: dto.fecha,
            motivo
        }, {
            fecha: obs.fecha
        });
        const mensaje = (0, _constants1.mensajeReprogramada)(dto.fecha);
        await this.comun.notificarDocente(obs.docenteId, "Observación de aula reprogramada", mensaje, obs.id);
        return {
            observacion: await this.comun.cargar(obs.id),
            mensaje
        };
    }
    async cancelar(id, dto, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        const motivo = dto.motivo?.trim();
        if (!motivo) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_MOTIVO);
        if (obs.estado !== "programada") {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SOLO_PROGRAMADA);
        }
        this.comun.exigirBimestreAbierto(obs.periodoEstado);
        await this.repo.registrarCambio({
            observacionId: obs.id,
            tipo: "cancelacion",
            fechaAnterior: obs.fecha,
            horaAnterior: obs.horaInicioProgramada,
            motivo,
            usuarioId: actor.id
        });
        await this.repo.actualizar(obs.id, {
            estado: "cancelada",
            motivoCancelacion: motivo,
            canceladaEn: new Date().toISOString(),
            canceladaPorId: actor.id
        });
        await this.comun.auditar(actor, "actualizar", "observaciones_aula", obs.id, {
            estado: "cancelada",
            motivo
        }, {
            estado: obs.estado
        });
        await this.comun.notificarDocente(obs.docenteId, "Observación de aula cancelada", `Se canceló la observación del ${obs.fecha.split("-").reverse().join("/")}. Motivo: ${motivo}`, obs.id);
        return {
            observacion: await this.comun.cargar(obs.id)
        };
    }
    async programarReobservacion(id, dto, actor) {
        const origen = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, origen);
        if (origen.estado !== "retroalimentada") {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SOLO_RETROALIMENTADA);
        }
        return await this.programar({
            docenteId: origen.docenteId,
            cursoSeccionId: origen.cursoSeccionId,
            fecha: dto.fecha,
            horaInicio: dto.horaInicio,
            observadorUsuarioId: actor.id
        }, actor, origen.id);
    }
    /** «Vencida»: sigue programada y su fecha ya pasó. */ conVencimiento(obs, hoy) {
        return {
            ...obs,
            vencida: obs.estado === "programada" && obs.fecha < hoy
        };
    }
    async listar(filtros) {
        const filas = await this.repo.listar({
            ...filtros,
            anioAcademicoId: filtros.anioAcademicoId
        });
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        return filas.map((f)=>this.conVencimiento(f, hoy));
    }
    async cronograma(anioAcademicoId) {
        const anioId = anioAcademicoId ?? this.anioLectivo.id() ?? await this.repo.anioEnCurso() ?? undefined;
        if (!anioId) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_ANIO);
        const meta = await this.comun.cantidadObjetivo();
        const [docentes, conteos] = await Promise.all([
            this.repo.docentesActivos(),
            this.repo.conteosPorDocente(anioId)
        ]);
        const filas = docentes.map((d)=>{
            const propias = conteos.filter((c)=>c.docenteId === d.id);
            const realizadas = propias.filter((c)=>ObservacionesProgramacionService.REALIZADAS.includes(c.estado)).length;
            const programadas = propias.filter((c)=>c.estado === "programada" || c.estado === "en_observacion").length;
            return {
                docenteId: d.id,
                docenteNombre: d.nombre,
                realizadas,
                programadas,
                meta,
                faltanParaMeta: Math.max(0, meta - realizadas),
                faltanPorProgramar: Math.max(0, meta - realizadas - programadas)
            };
        });
        const realizadas = filas.reduce((s, f)=>s + f.realizadas, 0);
        const programadas = filas.reduce((s, f)=>s + f.programadas, 0);
        const metaTotal = meta * filas.length;
        return {
            anioAcademicoId: anioId,
            meta,
            docentes: filas,
            total: {
                realizadas,
                programadas,
                meta: metaTotal,
                porcentaje: metaTotal === 0 ? 0 : Math.round(realizadas / metaTotal * 100)
            }
        };
    }
    constructor(comun, anioLectivo){
        this.comun = comun;
        this.anioLectivo = anioLectivo;
    }
};
/** Observaciones realizadas = la visita ya se hizo (notas cerradas en adelante). */ ObservacionesProgramacionService.REALIZADAS = [
    "notas_cerradas",
    "calificada",
    "retroalimentada"
];
ObservacionesProgramacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _observacionescomunservice.ObservacionesComunService === "undefined" ? Object : _observacionescomunservice.ObservacionesComunService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], ObservacionesProgramacionService);

//# sourceMappingURL=observaciones-programacion.service.js.map