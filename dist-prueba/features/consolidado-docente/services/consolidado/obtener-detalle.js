"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get cerrarConsolidado () {
        return cerrarConsolidado;
    },
    get historialVersiones () {
        return historialVersiones;
    },
    get obtenerDetalle () {
        return obtenerDetalle;
    },
    get obtenerMiSeguimiento () {
        return obtenerMiSeguimiento;
    },
    get reabrirConsolidado () {
        return reabrirConsolidado;
    },
    get registrarDecision () {
        return registrarDecision;
    },
    get solicitarRevision () {
        return solicitarRevision;
    }
});
const _fichadocenteutil = require("../../../../common/utils/ficha-docente.util");
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _utils = require("../../utils");
const _exigiracceso = require("./exigir-acceso");
async function obtenerDetalle(deps, consolidadoId, actor) {
    const consolidado = await deps.repository.obtenerConsolidadoPorId(consolidadoId);
    if (!consolidado) {
        throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
    }
    await (0, _exigiracceso.exigirAccesoAlConsolidado)(deps, consolidado.docenteId, actor);
    const periodo = await deps.repository.obtenerPeriodo(consolidado.periodoId);
    if (!periodo) {
        throw new _common.NotFoundException("Bimestre no encontrado.");
    }
    const sesiones = await deps.repository.obtenerDetalleSesiones(consolidado.docenteId, periodo.fechaInicio, periodo.fechaFin);
    const solicitudPendiente = await deps.repository.obtenerSolicitudPendiente(consolidado.id);
    return {
        consolidado: {
            ...consolidado,
            ...(0, _utils.calcularHorasPedagogicas)(consolidado.minutosProgramados, consolidado.minutosDictados, consolidado.minutosHoraPedagogica),
            tiempoTotalFueraTexto: (0, _utils.formatearMinutosAHrsMin)(consolidado.minutosTotalFuera)
        },
        sesiones,
        solicitudPendiente,
        firmaDocenteUrl: consolidado.firmaDocenteUrl
    };
}
async function obtenerMiSeguimiento(deps, periodoId, actor) {
    const docente = await deps.repository.obtenerDocenteDePersona(actor.personaId);
    if (!docente) {
        throw (0, _fichadocenteutil.sinFichaDocente)();
    }
    const consolidado = await deps.repository.obtenerConsolidadoVigenteDocente(docente.id, periodoId);
    // Que todavía no se haya generado no es un error: la pantalla lo explica.
    if (!consolidado) return null;
    return await obtenerDetalle(deps, consolidado.id, actor);
}
async function registrarDecision(deps, calls, consolidadoId, dto, actor) {
    calls.exigirDirectorOAdmin(actor);
    const consolidado = await deps.repository.obtenerConsolidadoPorId(consolidadoId);
    if (!consolidado) {
        throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
    }
    // No se cambia a una decisión sin compromisos mientras queden compromisos pendientes (RF-013 V2).
    if (!_constants.DECISIONES_CON_COMPROMISO.includes(dto.decision)) {
        const pendientes = await deps.repository.contarCompromisosPendientes(consolidado.docenteId, consolidado.periodoId);
        if (pendientes > 0) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISOS_PENDIENTES_CAMBIO_DECISION);
        }
    }
    const actualizado = await deps.repository.actualizarDecision(consolidadoId, dto.decision, dto.observacion);
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "actualizar",
        tabla: "consolidados_docente",
        registroId: consolidadoId,
        valorAnterior: {
            decision: consolidado.decision,
            observacion: consolidado.observacion
        },
        valorNuevo: {
            decision: dto.decision,
            observacion: dto.observacion
        }
    });
    return actualizado;
}
async function reabrirConsolidado(deps, calls, consolidadoId, actor) {
    calls.exigirDirectorOAdmin(actor);
    const consolidado = await deps.repository.obtenerConsolidadoPorId(consolidadoId);
    if (!consolidado) {
        throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
    }
    // Una versión anterior es historial: reabrirla no habilita nada y altera lo ya cerrado
    if (!consolidado.vigente) {
        throw new _common.ConflictException(_constants.MENSAJES_CONSOLIDADO.REAPERTURA_NO_VIGENTE);
    }
    const periodoReapertura = await deps.repository.obtenerPeriodo(consolidado.periodoId);
    if (periodoReapertura?.anioEstado === "cerrado") {
        throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.ANIO_CERRADO);
    }
    const actualizado = await deps.repository.reabrirConsolidado(consolidadoId);
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "actualizar",
        tabla: "consolidados_docente",
        registroId: consolidadoId,
        valorAnterior: {
            estado: consolidado.estado
        },
        valorNuevo: {
            estado: "reabierto"
        }
    });
    return {
        consolidado: actualizado,
        mensaje: _constants.MENSAJES_CONSOLIDADO.CONSOLIDADO_REABIERTO
    };
}
async function cerrarConsolidado(deps, calls, consolidadoId, dto, actor) {
    calls.exigirDirectorOAdmin(actor);
    const consolidado = await deps.repository.obtenerConsolidadoPorId(consolidadoId);
    if (!consolidado) {
        throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
    }
    if (consolidado.estado !== "reabierto" || !consolidado.vigente) {
        throw new _common.ConflictException(_constants.MENSAJES_CONSOLIDADO.CIERRE_SIN_REAPERTURA);
    }
    // Si ya es versión 1 o superior, para versionar a 2+ es obligatorio el motivo - CP-RF013-09
    if (consolidado.version >= 1 && !dto.motivoCambio?.trim()) {
        throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.NUEVO_CIERRE_SIN_MOTIVO);
    }
    const periodo = await deps.repository.obtenerPeriodo(consolidado.periodoId);
    if (!periodo) {
        throw new _common.NotFoundException("Bimestre no encontrado.");
    }
    if (periodo.anioEstado === "cerrado") {
        throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.ANIO_CERRADO);
    }
    // Recalcular métricas actuales (incluyendo ausencias anuladas o corregidas)
    const metricas = await deps.repository.calcularMetricasDocente(consolidado.docenteId, periodo.fechaInicio, periodo.fechaFin);
    const nuevaVersion = await deps.repository.cerrarConNuevaVersion(consolidadoId, dto.motivoCambio.trim(), {
        ...metricas,
        minutosHoraPedagogica: await calls.minutosHoraPedagogica()
    }, actor.id);
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "actualizar",
        tabla: "consolidados_docente",
        registroId: nuevaVersion.id,
        valorAnterior: {
            id: consolidado.id,
            version: consolidado.version
        },
        valorNuevo: {
            id: nuevaVersion.id,
            version: nuevaVersion.version,
            motivoCambio: dto.motivoCambio
        }
    });
    return {
        version: nuevaVersion.version,
        mensaje: (0, _constants.mensajeNuevaVersion)(nuevaVersion.version)
    };
}
async function historialVersiones(deps, calls, consolidadoId, actor) {
    calls.exigirAccesoGeneral(actor);
    const consolidado = await deps.repository.obtenerConsolidadoPorId(consolidadoId);
    if (!consolidado) {
        throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
    }
    return await deps.repository.listarHistorialVersiones(consolidado.docenteId, consolidado.periodoId);
}
async function solicitarRevision(deps, consolidadoId, dto, actor) {
    if (actor.role !== "Docente") {
        throw new _common.ForbiddenException("Solo los docentes pueden enviar solicitudes de revisión.");
    }
    if (!dto.motivo?.trim()) {
        throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.SOLICITUD_SIN_MOTIVO);
    }
    const consolidado = await deps.repository.obtenerConsolidadoPorId(consolidadoId);
    if (!consolidado) {
        throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
    }
    const docenteActor = await deps.repository.obtenerDocenteDePersona(actor.personaId);
    if (!docenteActor || docenteActor.id !== consolidado.docenteId) {
        throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
    }
    const pendiente = await deps.repository.obtenerSolicitudPendiente(consolidadoId);
    if (pendiente) {
        throw new _common.ConflictException(_constants.MENSAJES_CONSOLIDADO.SOLICITUD_REPETIDA);
    }
    const solicitud = await deps.repository.crearSolicitudRevision({
        consolidadoId,
        docenteId: consolidado.docenteId,
        motivo: dto.motivo.trim(),
        adjuntoUrl: dto.adjuntoUrl
    });
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "crear",
        tabla: "solicitudes_revision_consolidado",
        registroId: solicitud.id,
        valorNuevo: solicitud
    });
    // Notificar al director si corresponde
    if (consolidado.generadoPorId) {
        await deps.notificacionesService.enviar({
            usuarioId: consolidado.generadoPorId,
            tipo: "informacion",
            titulo: "Nueva solicitud de revisión de consolidado",
            mensaje: `El docente ${consolidado.docenteNombre} ha enviado una solicitud de revisión para el consolidado del ${consolidado.periodoNombre}.`,
            enlaceUrl: `/admin/consolidados-docentes?periodoId=${consolidado.periodoId}`
        });
    }
    return {
        solicitud,
        mensaje: _constants.MENSAJES_CONSOLIDADO.SOLICITUD_ENVIADA
    };
}

//# sourceMappingURL=obtener-detalle.js.map