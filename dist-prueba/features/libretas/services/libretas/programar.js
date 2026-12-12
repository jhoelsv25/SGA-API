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
    get cambiarFecha () {
        return cambiarFecha;
    },
    get crearPendientesDeMatricula () {
        return crearPendientesDeMatricula;
    },
    get eliminarPendientesPorRetiro () {
        return eliminarPendientesPorRetiro;
    },
    get programar () {
        return programar;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _utils = require("../../utils");
const _periododelanio = require("./periodo-del-anio");
async function programar(deps, calls, periodoId, fechaLimite, actor, ip) {
    calls.exigirPrograma(actor);
    const periodo = await (0, _periododelanio.periodoDelAnio)(deps, periodoId);
    (0, _periododelanio.exigirAnioAbierto)(periodo);
    if (await deps.repository.existeProgramacion(periodoId)) {
        throw new _common.ConflictException(_constants.MENSAJES_LIBRETAS.YA_PROGRAMADO);
    }
    const cantidad = await deps.repository.programar(periodoId, periodo.anioAcademicoId, fechaLimite.slice(0, 10));
    const mensaje = (0, _constants.mensajeProgramadas)(cantidad, periodo.nombre, (0, _utils.formatearFechaLimite)(fechaLimite));
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "crear",
        tabla: "libretas",
        registroId: periodoId,
        valorNuevo: {
            periodoId,
            fechaLimite,
            cantidad
        },
        direccionIp: ip
    });
    return {
        mensaje,
        cantidad,
        periodoId,
        fechaLimite: fechaLimite.slice(0, 10)
    };
}
async function cambiarFecha(deps, calls, periodoId, fechaLimite, actor, ip) {
    calls.exigirPrograma(actor);
    (0, _periododelanio.exigirAnioAbierto)(await calls.periodoDelAnio(periodoId));
    if (!await deps.repository.existeProgramacion(periodoId)) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.SIN_PROGRAMAR);
    }
    const actualizadas = await deps.repository.cambiarFechaPendientes(periodoId, fechaLimite.slice(0, 10));
    if (actualizadas === 0) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.SIN_PENDIENTES);
    }
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "actualizar",
        tabla: "libretas",
        registroId: periodoId,
        valorNuevo: {
            fechaLimite,
            actualizadas,
            soloPendientes: true
        },
        direccionIp: ip
    });
    return {
        actualizadas,
        fechaLimite: fechaLimite.slice(0, 10)
    };
}
async function crearPendientesDeMatricula(deps, matriculaId) {
    return deps.repository.crearPendientesDeMatricula(matriculaId);
}
async function eliminarPendientesPorRetiro(deps, matriculaId, fechaRetiro) {
    return deps.repository.eliminarPendientesAntesDeLimite(matriculaId, fechaRetiro.slice(0, 10));
}

//# sourceMappingURL=programar.js.map