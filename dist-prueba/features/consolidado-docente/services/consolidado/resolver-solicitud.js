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
    get descargarFichaPdf () {
        return descargarFichaPdf;
    },
    get exportarExcel () {
        return exportarExcel;
    },
    get resolverSolicitud () {
        return resolverSolicitud;
    },
    get validarModificacionPermitida () {
        return validarModificacionPermitida;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _exigiracceso = require("./exigir-acceso");
const _utils = require("../../utils");
async function resolverSolicitud(deps, calls, solicitudId, dto, actor) {
    calls.exigirDirectorOAdmin(actor);
    const solicitud = await deps.repository.obtenerSolicitudPorId(solicitudId);
    if (!solicitud) {
        throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.SOLICITUD_NO_ENCONTRADA);
    }
    if (solicitud.estado !== "solicitada") {
        throw new _common.ConflictException(_constants.MENSAJES_CONSOLIDADO.SOLICITUD_NO_PENDIENTE);
    }
    if (dto.accion === "rechazar" && !dto.respuesta?.trim()) {
        throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.SOLICITUD_RECHAZADA_SIN_RESPUESTA);
    }
    const respuestaFinal = dto.respuesta?.trim() || "";
    const resuelta = await deps.repository.resolverSolicitud(solicitudId, dto.accion, respuestaFinal, actor.id);
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "actualizar",
        tabla: "solicitudes_revision_consolidado",
        registroId: solicitudId,
        valorAnterior: {
            estado: solicitud.estado
        },
        valorNuevo: {
            estado: resuelta.estado,
            respuesta: respuestaFinal
        }
    });
    // Notificar al docente
    if (solicitud.docenteUsuarioId) {
        const consolidadoSolicitud = await deps.repository.obtenerConsolidadoPorId(solicitud.consolidadoId);
        const periodoDestino = consolidadoSolicitud?.periodoId ?? solicitud.consolidadoId;
        const textoMensaje = dto.accion === "aceptar" ? `Tu solicitud de revisión fue aceptada. El consolidado fue reabierto.${respuestaFinal ? " Respuesta: " + respuestaFinal : ""}` : `Tu solicitud de revisión fue rechazada. Respuesta: ${respuestaFinal}`;
        await deps.notificacionesService.enviar({
            usuarioId: solicitud.docenteUsuarioId,
            tipo: "informacion",
            titulo: `Solicitud de revisión ${dto.accion === "aceptar" ? "aceptada" : "rechazada"}`,
            mensaje: textoMensaje,
            enlaceUrl: `/admin/mi-seguimiento?periodoId=${periodoDestino}`
        });
    }
    return {
        solicitud: resuelta,
        mensaje: dto.accion === "aceptar" ? "Solicitud aceptada y consolidado reabierto." : "Solicitud rechazada con respuesta."
    };
}
async function exportarExcel(deps, calls, periodoId, actor, generadoPor) {
    calls.exigirAccesoGeneral(actor);
    const periodo = await deps.repository.obtenerPeriodo(periodoId);
    if (!periodo) {
        throw new _common.NotFoundException("Bimestre no encontrado.");
    }
    const consolidados = await deps.repository.obtenerConsolidadosVigentesPeriodo(periodoId);
    const institucion = await deps.institucionService.get().catch(()=>null);
    return await (0, _utils.generarExcelConsolidados)(periodo.nombre, consolidados, {
        institucion: institucion?.nombre ?? "SGA Colegio",
        generadoPor
    });
}
async function descargarFichaPdf(deps, consolidadoId, actor) {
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
    return await (0, _utils.generarFichaDocentePdf)({
        colegio: {
            nombre: "I.E. NUESTRA SEÑORA DEL CARMEN — SECUNDARIA"
        },
        docente: {
            nombreCompleto: consolidado.docenteNombre,
            numeroDocumento: consolidado.docenteDni,
            firmaUrl: consolidado.firmaDocenteUrl
        },
        consolidado: {
            bimestre: periodo.nombre,
            version: consolidado.version,
            estado: consolidado.estado,
            generadoEn: consolidado.generadoEn,
            sesionesProgramadas: consolidado.sesionesProgramadas,
            sesionesCumplidas: consolidado.sesionesCumplidas,
            sesionesParciales: consolidado.sesionesParciales,
            sesionesNoCumplidas: consolidado.sesionesNoCumplidas,
            sesionesJustificadas: consolidado.sesionesJustificadas,
            totalAusencias: consolidado.totalAusencias,
            minutosFueraAula: consolidado.minutosFueraAula,
            minutosPerdidosFirma: consolidado.minutosPerdidosFirma,
            minutosTotalFuera: consolidado.minutosTotalFuera,
            tiempoTotalFueraTexto: (0, _utils.formatearMinutosAHrsMin)(consolidado.minutosTotalFuera),
            decision: consolidado.decision,
            observacion: consolidado.observacion
        },
        sesiones: sesiones.map((s)=>({
                fecha: s.fecha,
                curso: s.cursoNombre,
                seccion: s.seccionNombre,
                grado: s.gradoNombre,
                tema: s.tema,
                horaIngresoFirmada: s.horaIngresoFirmada,
                horaSalidaFirmada: s.horaSalidaFirmada,
                minutosPerdidos: s.minutosPerdidos,
                estado: s.estado,
                ausencias: s.ausencias.map((a)=>({
                        tramoHorario: a.tramoHorario,
                        minutos: a.minutos,
                        motivo: a.motivo,
                        observacion: a.observacion,
                        descargo: a.descargo,
                        anulada: a.anulada
                    }))
            }))
    });
}
async function validarModificacionPermitida(deps, docenteId, fecha) {
    const bloqueado = await deps.repository.consolidadoCerradoBloqueante(docenteId, fecha);
    if (bloqueado) {
        throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.CONSOLIDADO_CERRADO);
    }
}

//# sourceMappingURL=resolver-solicitud.js.map