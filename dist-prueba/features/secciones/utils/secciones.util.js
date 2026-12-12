/**
 * Utilidades para el formato y mensajes de secciones.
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
    get construirMensajeSeccionRepetida () {
        return construirMensajeSeccionRepetida;
    },
    get formatearNombreCompleto () {
        return formatearNombreCompleto;
    }
});
function construirMensajeSeccionRepetida(nombre, gradoNumero) {
    return `Ya existe la sección ${nombre} de ${gradoNumero}.° en este año.`;
}
function formatearNombreCompleto(nombres, apellidoPaterno, apellidoMaterno) {
    return [
        nombres,
        apellidoPaterno,
        apellidoMaterno
    ].filter(Boolean).join(" ");
}

//# sourceMappingURL=secciones.util.js.map