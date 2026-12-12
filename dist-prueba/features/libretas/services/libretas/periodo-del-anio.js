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
    get alcanceEfectivo () {
        return alcanceEfectivo;
    },
    get exigirAlcance () {
        return exigirAlcance;
    },
    get exigirAnioAbierto () {
        return exigirAnioAbierto;
    },
    get exigirPrograma () {
        return exigirPrograma;
    },
    get exigirProgramacion () {
        return exigirProgramacion;
    },
    get notificarPublicacion () {
        return notificarPublicacion;
    },
    get periodoDelAnio () {
        return periodoDelAnio;
    },
    get puedeProgramar () {
        return puedeProgramar;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../constants");
async function periodoDelAnio(deps, periodoId) {
    const periodo = await deps.repository.obtenerPeriodo(periodoId);
    if (!periodo) throw new _common.NotFoundException(_constants.MENSAJES_LIBRETAS.PERIODO_NO_ENCONTRADO);
    const anioId = await deps.repository.anioDeTrabajo(deps.anioLectivo.id());
    if (periodo.anioAcademicoId !== anioId) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.PERIODO_NO_ENCONTRADO);
    }
    return periodo;
}
function exigirAnioAbierto(periodo) {
    if (periodo.anioEstado === "cerrado") {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.ANIO_CERRADO);
    }
}
async function exigirProgramacion(deps, periodoId) {
    if (!await deps.repository.existeProgramacion(periodoId)) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.SIN_PROGRAMAR);
    }
}
async function exigirAlcance(deps, calls, actor, seccionId) {
    const alcance = await calls.alcanceEfectivo(actor);
    if (alcance === "colegio") return;
    if (alcance === "tutoria") {
        const esTutor = await deps.repository.esTutorDeSeccion(actor.personaId, seccionId);
        if (!esTutor) throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.SIN_PERMISO_SECCION);
        return;
    }
    if (alcance === "mis_secciones") {
        const esTutor = await deps.repository.esTutorDeSeccion(actor.personaId, seccionId);
        const dicta = await deps.repository.dictaEnSeccion(actor.personaId, seccionId);
        if (!esTutor && !dicta) throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.SIN_PERMISO_SECCION);
        return;
    }
    throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.SIN_PERMISO_SECCION);
}
async function alcanceEfectivo(deps, actor) {
    const guardado = await deps.repository.obtenerAlcance(actor.roleId);
    if (guardado) return guardado;
    const rol = actor.role.toLowerCase();
    if (rol === "docente") return "mis_secciones";
    if ([
        "director",
        "subdirector",
        "secretaria",
        "administrador"
    ].includes(rol)) return "colegio";
    return null;
}
function puedeProgramar(actor) {
    return _constants.ROLES_PROGRAMAN.includes(actor.role.toLowerCase());
}
function exigirPrograma(calls, actor) {
    if (!calls.puedeProgramar(actor)) {
        throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.PROGRAMAR_DENEGADO);
    }
}
async function notificarPublicacion(deps, items, bimestre) {
    const destinatarios = new Set();
    for (const item of items){
        if (item.usuarioEstudianteId) destinatarios.add(item.usuarioEstudianteId);
        if (item.usuarioApoderadoId) destinatarios.add(item.usuarioApoderadoId);
    }
    await Promise.all([
        ...destinatarios
    ].map((usuarioId)=>deps.notificacionesService.enviar({
            usuarioId,
            titulo: "Libreta disponible",
            mensaje: `Ya puedes ver la libreta del ${bimestre}.`,
            tipo: "informacion",
            enlaceUrl: "/admin/mis-libretas",
            canales: [
                "in_app"
            ]
        }).catch(()=>undefined)));
}

//# sourceMappingURL=periodo-del-anio.js.map