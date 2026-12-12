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
    get exigirAccesoAlConsolidado () {
        return exigirAccesoAlConsolidado;
    },
    get exigirAccesoGeneral () {
        return exigirAccesoGeneral;
    },
    get exigirDirectorOAdmin () {
        return exigirDirectorOAdmin;
    },
    get generarConsolidados () {
        return generarConsolidados;
    },
    get listarConsolidadosPeriodo () {
        return listarConsolidadosPeriodo;
    },
    get minutosHoraPedagogica () {
        return minutosHoraPedagogica;
    }
});
const _marcacionreglasutil = require("../../../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _utils = require("../../utils");
function exigirDirectorOAdmin(actor) {
    if (actor.role !== "Director" && actor.role !== "Administrador") {
        throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
    }
}
function tieneAccesoGeneral(actor) {
    return [
        "Director",
        "Subdirector",
        "Administrador"
    ].includes(actor.role);
}
function exigirAccesoGeneral(actor) {
    if (!tieneAccesoGeneral(actor)) {
        throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
    }
}
async function exigirAccesoAlConsolidado(deps, docenteId, actor) {
    if (tieneAccesoGeneral(actor)) return;
    const propio = await deps.repository.obtenerDocenteDePersona(actor.personaId);
    if (propio?.id !== docenteId) {
        throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
    }
}
async function minutosHoraPedagogica(deps) {
    const valor = await deps.repository.valorVariable(_constants.VARIABLES_CONSOLIDADO.MINUTOS_HORA_PEDAGOGICA);
    const minutos = Number.parseInt(valor ?? "", 10);
    if (Number.isNaN(minutos) || minutos < 1) {
        throw new _common.InternalServerErrorException(_constants.MENSAJES_CONSOLIDADO.VARIABLE_FALTANTE(_constants.VARIABLES_CONSOLIDADO.MINUTOS_HORA_PEDAGOGICA));
    }
    return minutos;
}
async function generarConsolidados(deps, calls, dto, actor) {
    calls.exigirDirectorOAdmin(actor);
    const periodo = await deps.repository.obtenerPeriodo(dto.periodoId);
    if (!periodo) {
        throw new _common.NotFoundException("Bimestre no encontrado.");
    }
    if (periodo.anioEstado === "cerrado") {
        throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.ANIO_CERRADO);
    }
    // Validar ventana de generación (última semana o cerrado) - CP-RF013-03
    const hoyIso = (0, _marcacionreglasutil.fechaEnColegio)();
    const puedeGenerar = (0, _utils.puedeGenerarConsolidadoPeriodo)(periodo.fechaFin, periodo.estado, hoyIso);
    if (!puedeGenerar) {
        throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.BIMESTRE_AUN_ABIERTO);
    }
    const minutosHoraPedagogica = await calls.minutosHoraPedagogica();
    // Generación individual
    if (dto.docenteId) {
        const existente = await deps.repository.obtenerConsolidadoVigenteDocente(dto.docenteId, periodo.id);
        if (existente) {
            throw new _common.ConflictException(_constants.MENSAJES_CONSOLIDADO.YA_EXISTE_CONSOLIDADO);
        }
        const metricas = await deps.repository.calcularMetricasDocente(dto.docenteId, periodo.fechaInicio, periodo.fechaFin);
        const consolidado = await deps.repository.crearConsolidado({
            docenteId: dto.docenteId,
            periodoId: periodo.id,
            ...metricas,
            minutosHoraPedagogica,
            generadoPorId: actor.id
        });
        await deps.auditService.log({
            usuarioId: actor.id,
            accion: "crear",
            tabla: "consolidados_docente",
            registroId: consolidado.id,
            valorNuevo: consolidado
        });
        return {
            id: consolidado.id,
            mensaje: `Consolidado del ${periodo.nombre} generado exitosamente.`
        };
    }
    // Generación masiva para todos los docentes con sesiones en el bimestre - CP-RF013-01
    const docentes = await deps.repository.listarDocentesConSesionesEnPeriodo(periodo.fechaInicio, periodo.fechaFin);
    let creados = 0;
    for (const docente of docentes){
        const existente = await deps.repository.obtenerConsolidadoVigenteDocente(docente.docenteId, periodo.id);
        if (existente) continue;
        const metricas = await deps.repository.calcularMetricasDocente(docente.docenteId, periodo.fechaInicio, periodo.fechaFin);
        const consolidado = await deps.repository.crearConsolidado({
            docenteId: docente.docenteId,
            periodoId: periodo.id,
            ...metricas,
            minutosHoraPedagogica,
            generadoPorId: actor.id
        });
        creados++;
        await deps.auditService.log({
            usuarioId: actor.id,
            accion: "crear",
            tabla: "consolidados_docente",
            registroId: consolidado.id,
            valorNuevo: consolidado
        });
        if (docente.usuarioId) {
            await deps.notificacionesService.enviar({
                usuarioId: docente.usuarioId,
                tipo: "informacion",
                titulo: "Consolidado de seguimiento disponible",
                mensaje: `Se ha generado tu consolidado de seguimiento del ${periodo.nombre}.`,
                enlaceUrl: `/admin/mi-seguimiento?periodoId=${periodo.id}`
            });
        }
    }
    return {
        creados,
        mensaje: (0, _constants.mensajeConsolidadosGenerados)(creados, periodo.nombre)
    };
}
async function listarConsolidadosPeriodo(deps, calls, dto, actor) {
    calls.exigirAccesoGeneral(actor);
    const consolidados = await deps.repository.obtenerConsolidadosVigentesPeriodo(dto.periodoId);
    if (dto.ordenarPor) {
        const campo = dto.ordenarPor;
        const asc = dto.orden === "asc";
        consolidados.sort((a, b)=>{
            const valA = a[campo];
            const valB = b[campo];
            if (typeof valA === "number" && typeof valB === "number") {
                return asc ? valA - valB : valB - valA;
            }
            return asc ? String(valA || "").localeCompare(String(valB || "")) : String(valB || "").localeCompare(String(valA || ""));
        });
    }
    return consolidados;
}

//# sourceMappingURL=exigir-acceso.js.map