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
    get calcularApoyo () {
        return calcularApoyo;
    },
    get dentroDelRango () {
        return dentroDelRango;
    },
    get ordenarRanking () {
        return ordenarRanking;
    },
    get rankingDeDocentes () {
        return rankingDeDocentes;
    },
    get valorParaOrdenar () {
        return valorParaOrdenar;
    }
});
const _utils = require("../../sesiones-clase/utils");
/** Estados con firma o resolución definitiva: los únicos que cuentan en los indicadores de apoyo. */ const EJECUTADAS = [
    "cumplida",
    "parcial"
];
const redondear = (valor, decimales)=>{
    const f = 10 ** decimales;
    return Math.round(valor * f) / f;
};
const MS_DIA = 24 * 60 * 60 * 1000;
const marca = (texto)=>Date.parse(`${texto.replace(" ", "T").slice(0, 19)}Z`);
function dentroDelRango(fecha, ctx) {
    return fecha >= ctx.desde && fecha <= ctx.hasta && fecha < ctx.hoy;
}
function calcularApoyo(sesionesTodas, ausenciasTodas, justificacionesTodas, ctx) {
    const sesiones = sesionesTodas.filter((s)=>dentroDelRango(s.fecha, ctx));
    const ejecutadas = sesiones.filter((s)=>EJECUTADAS.includes(s.estado));
    // Jornadas efectivas: las justificadas salen del denominador; la parcial cuenta sus minutos reales.
    const programadas = sesiones.filter((s)=>s.estado !== "justificada");
    const minutosProgramados = programadas.reduce((t, s)=>t + s.minutosBloque, 0);
    const minutosEfectivos = ejecutadas.reduce((t, s)=>t + Math.max(0, s.minutosBloque - s.minutosPerdidos), 0);
    const jornadasEfectivas = {
        sinDatos: minutosProgramados === 0,
        valor: minutosProgramados === 0 ? null : redondear(minutosEfectivos / minutosProgramados * 100, 2),
        minutosProgramados,
        minutosEfectivos
    };
    const totalPerdidos = ejecutadas.reduce((t, s)=>t + s.minutosPerdidos, 0);
    const minutosPerdidos = {
        sinDatos: ejecutadas.length === 0,
        total: ejecutadas.length === 0 ? null : totalPerdidos,
        promedioPorSesion: ejecutadas.length === 0 ? null : redondear(totalPerdidos / ejecutadas.length, 2),
        sesionesEjecutadas: ejecutadas.length
    };
    // Puntualidad: ingreso dentro de la tolerancia (retraso 0) sobre las sesiones con firma de ingreso.
    const puntuales = ejecutadas.filter((s)=>s.minutosRetraso === 0).length;
    const puntualidad = {
        sinDatos: ejecutadas.length === 0,
        valor: ejecutadas.length === 0 ? null : redondear(puntuales / ejecutadas.length * 100, 2),
        puntuales,
        sesionesConIngreso: ejecutadas.length
    };
    const ausencias = ausenciasTodas.filter((a)=>dentroDelRango(a.fecha, ctx));
    const minutosFueraAula = {
        sinDatos: ausencias.length === 0,
        minutos: ausencias.length === 0 ? null : ausencias.reduce((t, a)=>t + a.minutos, 0),
        supervisiones: ausencias.length
    };
    const resueltas = justificacionesTodas.filter((j)=>(j.estado === "aprobada" || j.estado === "rechazada") && j.revisadaEn !== null && j.revisadaEn.slice(0, 10) >= ctx.desde && j.revisadaEn.slice(0, 10) <= ctx.hasta);
    const vencidas = justificacionesTodas.filter((j)=>{
        if (j.estado !== "solicitada") return false;
        const solicitada = j.solicitadaEn.slice(0, 10);
        if (solicitada < ctx.desde || solicitada > ctx.hasta) return false;
        return (0, _utils.diasHabilesTranscurridos)(solicitada, ctx.hoy, ctx.diasSinClases) > ctx.avisoDias;
    });
    const dias = resueltas.map((j)=>(marca(j.revisadaEn) - marca(j.solicitadaEn)) / MS_DIA);
    const tiempoResolucion = {
        sinDatos: resueltas.length === 0 && vencidas.length === 0,
        promedioDias: resueltas.length === 0 ? null : redondear(dias.reduce((a, b)=>a + b, 0) / dias.length, 1),
        resueltas: resueltas.length,
        vencidas: vencidas.length
    };
    return {
        jornadasEfectivas,
        minutosPerdidos,
        puntualidad,
        minutosFueraAula,
        tiempoResolucion
    };
}
function valorParaOrdenar(resumen, indicador) {
    switch(indicador){
        case "jornadasEfectivas":
            return resumen.jornadasEfectivas.valor;
        case "minutosPerdidos":
            return resumen.minutosPerdidos.total;
        case "promedioMinutosPerdidos":
            return resumen.minutosPerdidos.promedioPorSesion;
        case "puntualidad":
            return resumen.puntualidad.valor;
        case "minutosFueraAula":
            return resumen.minutosFueraAula.minutos;
        case "tiempoResolucion":
            return resumen.tiempoResolucion.promedioDias;
    }
}
function ordenarRanking(filas, indicador, orden) {
    const signo = orden === "asc" ? 1 : -1;
    return [
        ...filas
    ].sort((a, b)=>{
        const va = valorParaOrdenar(a.resumen, indicador);
        const vb = valorParaOrdenar(b.resumen, indicador);
        if (va === null && vb === null) return a.docenteNombre.localeCompare(b.docenteNombre);
        if (va === null) return 1;
        if (vb === null) return -1;
        return va === vb ? a.docenteNombre.localeCompare(b.docenteNombre) : (va - vb) * signo;
    });
}
function rankingDeDocentes(sesiones, ausencias, justificaciones, ctx) {
    const nombres = new Map();
    for (const f of [
        ...sesiones,
        ...ausencias,
        ...justificaciones
    ]){
        nombres.set(f.docenteId, f.docenteNombre);
    }
    return [
        ...nombres
    ].map(([docenteId, docenteNombre])=>({
            docenteId,
            docenteNombre,
            resumen: calcularApoyo(sesiones.filter((s)=>s.docenteId === docenteId), ausencias.filter((a)=>a.docenteId === docenteId), justificaciones.filter((j)=>j.docenteId === docenteId), ctx)
        }));
}

//# sourceMappingURL=indicadores-apoyo.util.js.map