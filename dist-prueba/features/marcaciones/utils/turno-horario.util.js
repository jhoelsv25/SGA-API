"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "turnoSegunClases", {
    enumerable: true,
    get: function() {
        return turnoSegunClases;
    }
});
const _marcacionreglasutil = require("./marcacion-reglas.util");
const horaDe = (minutos)=>{
    const total = Math.min(Math.max(minutos, 0), 23 * 60 + 59);
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}:00`;
};
function turnoSegunClases(general, clases, fecha) {
    if (clases.length === 0) return general;
    const entrada = Math.min(...clases.map((c)=>(0, _marcacionreglasutil.minutosDelDia)(c.horaInicio)));
    const salida = Math.max(...clases.map((c)=>(0, _marcacionreglasutil.minutosDelDia)(c.horaFin)));
    const mover = (hora, baseGeneral, base)=>horaDe(base + (0, _marcacionreglasutil.minutosDelDia)(hora) - (0, _marcacionreglasutil.minutosDelDia)(baseGeneral));
    const dia = String((0, _marcacionreglasutil.diaIsoDeFecha)(fecha));
    const dias = general.diasLaborables.split(",").map((d)=>d.trim());
    return {
        ...general,
        horaEntrada: horaDe(entrada),
        horaSalida: horaDe(salida),
        ventanaEntradaInicio: mover(general.ventanaEntradaInicio, general.horaEntrada, entrada),
        ventanaEntradaFin: mover(general.ventanaEntradaFin, general.horaEntrada, entrada),
        ventanaSalidaInicio: mover(general.ventanaSalidaInicio, general.horaSalida, salida),
        ventanaSalidaFin: mover(general.ventanaSalidaFin, general.horaSalida, salida),
        // Un día con clases programadas es laborable para ese docente, aunque el turno general no lo incluya.
        diasLaborables: dias.includes(dia) ? general.diasLaborables : [
            ...dias,
            dia
        ].join(",")
    };
}

//# sourceMappingURL=turno-horario.util.js.map