/**
 * Utilitario único para manejo de fecha y hora local en la zona horaria oficial del colegio (America/Lima).
 * No añade dependencias externas; utiliza la API estándar Intl.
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
    get ZONA_HORARIA_LIMA () {
        return ZONA_HORARIA_LIMA;
    },
    get ahoraEnLima () {
        return ahoraEnLima;
    },
    get fechaHoyLima () {
        return fechaHoyLima;
    },
    get horaActualLima () {
        return horaActualLima;
    }
});
const ZONA_HORARIA_LIMA = "America/Lima";
const formateadorLima = new Intl.DateTimeFormat("en-US", {
    timeZone: ZONA_HORARIA_LIMA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    hourCycle: "h23"
});
function ahoraEnLima(referencia) {
    const fechaObj = referencia === undefined ? new Date() : typeof referencia === "object" ? referencia : new Date(referencia);
    const partes = formateadorLima.formatToParts(fechaObj);
    const mapa = {};
    for (const parte of partes){
        mapa[parte.type] = parte.value;
    }
    const fecha = `${mapa.year}-${mapa.month}-${mapa.day}`;
    const hora = `${mapa.hour}:${mapa.minute}:${mapa.second}`;
    return {
        fecha,
        hora,
        fechaHora: `${fecha} ${hora}`
    };
}
function fechaHoyLima(referencia) {
    return ahoraEnLima(referencia).fecha;
}
function horaActualLima(referencia) {
    return ahoraEnLima(referencia).hora;
}

//# sourceMappingURL=fecha-lima.util.js.map