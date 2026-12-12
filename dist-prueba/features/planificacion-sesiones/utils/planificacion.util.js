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
    get criteriosConDescripcion () {
        return criteriosConDescripcion;
    },
    get diaSemanaIso () {
        return diaSemanaIso;
    },
    get duracionBloqueMin () {
        return duracionBloqueMin;
    },
    get faltantesParaLista () {
        return faltantesParaLista;
    },
    get hayMomentosRepetidos () {
        return hayMomentosRepetidos;
    },
    get lunesDe () {
        return lunesDe;
    },
    get sumarDiasFecha () {
        return sumarDiasFecha;
    }
});
const _constants = require("../constants");
const aMinutos = (hora)=>{
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
};
function duracionBloqueMin(horaInicio, horaFin) {
    return aMinutos(horaFin) - aMinutos(horaInicio);
}
function diaSemanaIso(fecha) {
    const dia = new Date(`${fecha}T00:00:00Z`).getUTCDay();
    return dia === 0 ? 7 : dia;
}
function sumarDiasFecha(fecha, dias) {
    const d = new Date(`${fecha}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + dias);
    return d.toISOString().slice(0, 10);
}
function lunesDe(fecha) {
    return sumarDiasFecha(fecha, 1 - diaSemanaIso(fecha));
}
function faltantesParaLista(datos, duracionMin) {
    const faltas = [];
    const propositoOk = !!datos.proposito?.trim();
    const competenciaOk = datos.competencias.length > 0 && datos.competencias.every((c)=>c.desempenos.length > 0);
    const momentosOk = _constants.MOMENTOS.every((m)=>datos.momentos.some((x)=>x.momento === m && !!x.actividades?.trim() && (x.minutos ?? 0) > 0));
    if (!propositoOk || !competenciaOk || !momentosOk || !datos.evidencia?.trim()) {
        faltas.push(_constants.MENSAJES_PLANIFICACION.FALTA_COMPETENCIA);
    }
    if (momentosOk) {
        const suma = datos.momentos.reduce((a, m)=>a + (m.minutos ?? 0), 0);
        if (suma !== duracionMin) faltas.push(_constants.MENSAJES_PLANIFICACION.tiemposNoCuadran(suma, duracionMin));
    }
    if (!datos.criterios.some((c)=>c.trim()) || !datos.instrumentoCodigo) {
        faltas.push(_constants.MENSAJES_PLANIFICACION.FALTA_EVALUACION);
    }
    return faltas;
}
function hayMomentosRepetidos(momentos) {
    return new Set(momentos.map((m)=>m.momento)).size !== momentos.length;
}
function criteriosConDescripcion(criterios, descripciones) {
    const pares = (criterios ?? []).map((c, i)=>({
            criterio: c.trim(),
            descripcion: descripciones?.[i]?.trim() ?? ""
        })).filter((p)=>p.criterio);
    return {
        criterios: pares.map((p)=>p.criterio),
        criteriosDescripcion: pares.map((p)=>p.descripcion)
    };
}

//# sourceMappingURL=planificacion.util.js.map