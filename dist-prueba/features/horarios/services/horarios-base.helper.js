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
    get TTL_CACHE_HORARIO_SECCION_SEGUNDOS () {
        return TTL_CACHE_HORARIO_SECCION_SEGUNDOS;
    },
    get calcularAdvertenciasSeccion () {
        return calcularAdvertenciasSeccion;
    },
    get claveCacheHorarioSeccion () {
        return claveCacheHorarioSeccion;
    },
    get construirAdvertenciasDesdeResumen () {
        return construirAdvertenciasDesdeResumen;
    },
    get exigirSeccionAbierta () {
        return exigirSeccionAbierta;
    },
    get resolverAnioHorario () {
        return resolverAnioHorario;
    },
    get serializarBloqueAuditoria () {
        return serializarBloqueAuditoria;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
const _utils = require("../utils");
const TTL_CACHE_HORARIO_SECCION_SEGUNDOS = 300;
const claveCacheHorarioSeccion = (seccionId)=>`horarios:seccion:${seccionId}`;
function exigirSeccionAbierta(seccion) {
    if (seccion?.estado === "cerrada") {
        throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.SECCION_CERRADA);
    }
}
async function resolverAnioHorario(anioLectivoCls, aniosService, requiereEscritura) {
    const id = anioLectivoCls.id();
    const anio = id ? await aniosService.findById(id) : await aniosService.findEnCurso();
    if (requiereEscritura && anio.estado === "cerrado") {
        throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.ANIO_CERRADO);
    }
    return anio;
}
function construirAdvertenciasDesdeResumen(resumenHoras) {
    return resumenHoras.filter((item)=>item.horasHorario !== item.horasPlan).map((item)=>(0, _utils.construirAdvertenciaHorasPlan)(item.cursoNombre, item.horasHorario, item.horasPlan));
}
async function calcularAdvertenciasSeccion(horariosRepo, seccionId) {
    const [horasPlanMap, horasHorarioMap] = await Promise.all([
        horariosRepo.horasPlanPorCurso(seccionId),
        horariosRepo.horasPorCurso(seccionId)
    ]);
    if (!horasPlanMap || !horasHorarioMap) {
        return [];
    }
    const advertencias = [];
    for (const [cursoSeccionId, planInfo] of Object.entries(horasPlanMap)){
        const horasHorario = horasHorarioMap[cursoSeccionId] ?? 0;
        if (horasHorario !== planInfo.horasPlan) {
            advertencias.push((0, _utils.construirAdvertenciaHorasPlan)(planInfo.cursoNombre, horasHorario, planInfo.horasPlan));
        }
    }
    return advertencias;
}
function serializarBloqueAuditoria(bloque) {
    return {
        id: bloque.id,
        seccionId: bloque.seccionId,
        cursoSeccionId: bloque.cursoSeccionId,
        cursoNombre: bloque.cursoNombre,
        docenteNombre: bloque.docenteNombre,
        diaSemana: bloque.diaSemana,
        horaInicio: bloque.horaInicio,
        horaFin: bloque.horaFin,
        tipoBloque: bloque.tipoBloque,
        aula: bloque.aula
    };
}

//# sourceMappingURL=horarios-base.helper.js.map