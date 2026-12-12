/**
 * Utilidades puras para el cálculo y formato de la carga académica.
 */ "use strict";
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
    get construirMensajeExcesoJornada () {
        return construirMensajeExcesoJornada;
    },
    get formatearNombreCompleto () {
        return formatearNombreCompleto;
    }
});
function construirMensajeExcesoJornada(horasTotales, jornadaHoras) {
    return `El docente supera su jornada: tendrá ${horasTotales} horas asignadas de ${jornadaHoras}.`;
}
function formatearNombreCompleto(nombres, apellidoPaterno, apellidoMaterno) {
    return [
        nombres,
        apellidoPaterno,
        apellidoMaterno
    ].filter(Boolean).join(" ");
}

//# sourceMappingURL=carga-academica.util.js.map