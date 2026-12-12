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
    get apellidoDeNombre () {
        return apellidoDeNombre;
    },
    get diasHabilesTranscurridos () {
        return diasHabilesTranscurridos;
    },
    get duracionDeSesion () {
        return duracionDeSesion;
    },
    get elegirDestacada () {
        return elegirDestacada;
    },
    get evaluarIngreso () {
        return evaluarIngreso;
    },
    get horaDeMinutos () {
        return horaDeMinutos;
    },
    get lunesDeLaSemana () {
        return lunesDeLaSemana;
    },
    get minutosPerdidosAlSalir () {
        return minutosPerdidosAlSalir;
    },
    get minutosSalidaAnticipada () {
        return minutosSalidaAnticipada;
    },
    get planificarSesiones () {
        return planificarSesiones;
    },
    get viernesDeLaSemana () {
        return viernesDeLaSemana;
    }
});
const _utils = require("../../marcaciones/utils");
const _constants = require("../constants");
function horaDeMinutos(total) {
    const h = Math.floor(total / 60);
    const m = total % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
function planificarSesiones(bloques) {
    const porSeccion = new Map();
    for (const b of bloques){
        const lista = porSeccion.get(b.seccionId) ?? [];
        lista.push(b);
        porSeccion.set(b.seccionId, lista);
    }
    const sesiones = [];
    for (const lista of porSeccion.values()){
        lista.sort((a, b)=>(0, _utils.minutosDelDia)(a.horaInicio) - (0, _utils.minutosDelDia)(b.horaInicio));
        let actual = null;
        for (const b of lista){
            const esClase = b.tipoBloque === _constants.TIPO_BLOQUE_CLASE && b.cursoSeccionId && b.docenteId;
            const continua = esClase && actual !== null && actual.cursoSeccionId === b.cursoSeccionId && actual.docenteId === b.docenteId && (0, _utils.minutosDelDia)(actual.horaFin) === (0, _utils.minutosDelDia)(b.horaInicio);
            if (continua && actual) {
                actual.horaFin = b.horaFin;
                continue;
            }
            if (actual) sesiones.push(sinCurso(actual));
            actual = esClase ? {
                horarioId: b.horarioId,
                cursoSeccionId: b.cursoSeccionId,
                docenteId: b.docenteId,
                horaInicio: b.horaInicio,
                horaFin: b.horaFin
            } : null;
        }
        if (actual) sesiones.push(sinCurso(actual));
    }
    return sesiones;
}
function sinCurso(s) {
    return {
        horarioId: s.horarioId,
        docenteId: s.docenteId,
        horaInicio: s.horaInicio,
        horaFin: s.horaFin
    };
}
function evaluarIngreso(params) {
    const inicio = (0, _utils.minutosDelDia)(params.horaInicio);
    const fin = (0, _utils.minutosDelDia)(params.horaFin);
    const ahora = (0, _utils.minutosDelDia)(params.ahora);
    const apertura = inicio - params.minutosAntes;
    if (ahora < apertura) return {
        tipo: "antes",
        habilitaA: horaDeMinutos(apertura)
    };
    if (ahora >= fin) return {
        tipo: "despues"
    };
    const tarde = ahora - inicio;
    return {
        tipo: "ok",
        minutosRetraso: tarde > params.toleranciaIngreso ? tarde : 0
    };
}
function minutosSalidaAnticipada(horaFin, ahora, tolerancia) {
    const antes = (0, _utils.minutosDelDia)(horaFin) - (0, _utils.minutosDelDia)(ahora);
    return antes > tolerancia ? antes : 0;
}
function duracionDeSesion(horaInicio, horaFin) {
    return Math.max(0, (0, _utils.minutosDelDia)(horaFin) - (0, _utils.minutosDelDia)(horaInicio));
}
function minutosPerdidosAlSalir(params) {
    const antes = minutosSalidaAnticipada(params.horaFin, params.horaSalida, params.toleranciaSalida);
    return Math.min(duracionDeSesion(params.horaInicio, params.horaFin), params.minutosRetraso + antes);
}
function elegirDestacada(sesiones, ahora, minutosAntes) {
    const minutoActual = (0, _utils.minutosDelDia)(ahora);
    const abiertas = sesiones.filter((s)=>s.estado === "pendiente" || s.estado === "en_curso");
    const enCurso = abiertas.find((s)=>(0, _utils.minutosDelDia)(s.horaInicio) - minutosAntes <= minutoActual && minutoActual < (0, _utils.minutosDelDia)(s.horaFin));
    if (enCurso) return enCurso.id;
    const siguiente = abiertas.filter((s)=>(0, _utils.minutosDelDia)(s.horaInicio) > minutoActual).sort((a, b)=>(0, _utils.minutosDelDia)(a.horaInicio) - (0, _utils.minutosDelDia)(b.horaInicio))[0];
    return siguiente?.id ?? abiertas.find((s)=>s.estado === "en_curso")?.id ?? null;
}
const MS_DIA = 24 * 60 * 60 * 1000;
function diasHabilesTranscurridos(desde, hasta, diasSinClases = new Set()) {
    const inicio = Date.parse(`${desde}T00:00:00Z`);
    const fin = Date.parse(`${hasta}T00:00:00Z`);
    let total = 0;
    for(let t = inicio + MS_DIA; t <= fin; t += MS_DIA){
        const dia = new Date(t);
        const diaSemana = dia.getUTCDay();
        if (diaSemana === 0 || diaSemana === 6) continue;
        if (diasSinClases.has(dia.toISOString().slice(0, 10))) continue;
        total += 1;
    }
    return total;
}
function lunesDeLaSemana(fecha) {
    const t = Date.parse(`${fecha}T00:00:00Z`);
    const diasDesdeLunes = (new Date(t).getUTCDay() + 6) % 7;
    return new Date(t - diasDesdeLunes * MS_DIA).toISOString().slice(0, 10);
}
function viernesDeLaSemana(fecha) {
    const lunes = Date.parse(`${lunesDeLaSemana(fecha)}T00:00:00Z`);
    return new Date(lunes + 4 * MS_DIA).toISOString().slice(0, 10);
}
function apellidoDeNombre(nombreCompleto) {
    return nombreCompleto.split(",")[0].trim();
}

//# sourceMappingURL=sesiones.util.js.map