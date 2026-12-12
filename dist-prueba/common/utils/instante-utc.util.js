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
    get esPosterior () {
        return esPosterior;
    },
    get isoDeInstanteUtc () {
        return isoDeInstanteUtc;
    },
    get isoDeInstanteUtcOpcional () {
        return isoDeInstanteUtcOpcional;
    }
});
/**
 * Las columnas `timestamp` sin zona guardan UTC y la base las devuelve como "YYYY-MM-DD HH:mm:ss".
 * Compararlas como texto o leerlas sin zona desplaza la hora: estas funciones fijan la zona.
 */ const TERMINA_CON_ZONA = /(Z|[+-]\d{2}:?\d{2})$/i;
function isoDeInstanteUtc(valor) {
    const conSeparador = valor.trim().replace(" ", "T");
    const conHora = conSeparador.includes("T") ? conSeparador : `${conSeparador}T00:00:00`;
    const conZona = TERMINA_CON_ZONA.test(conHora) ? conHora : `${conHora}Z`;
    return new Date(conZona).toISOString();
}
function isoDeInstanteUtcOpcional(valor) {
    return valor ? isoDeInstanteUtc(valor) : null;
}
function esPosterior(instante, referencia) {
    return Date.parse(isoDeInstanteUtc(instante)) > Date.parse(isoDeInstanteUtc(referencia));
}

//# sourceMappingURL=instante-utc.util.js.map