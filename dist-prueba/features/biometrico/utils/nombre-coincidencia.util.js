/** Palabras de un nombre: mayúsculas, sin tildes ni signos, sin repetir; el orden no importa. */ "use strict";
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
    get UMBRAL_NO_COINCIDE () {
        return UMBRAL_NO_COINCIDE;
    },
    get palabrasDeNombre () {
        return palabrasDeNombre;
    },
    get puntajeCoincidenciaNombre () {
        return puntajeCoincidenciaNombre;
    }
});
function palabrasDeNombre(nombre) {
    const limpio = (nombre ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z0-9Ñ ]+/g, " ");
    return [
        ...new Set(limpio.split(/\s+/).filter((p)=>p.length > 0))
    ];
}
function puntajeCoincidenciaNombre(nombreReloj, nombrePersona) {
    const a = palabrasDeNombre(nombreReloj);
    const b = palabrasDeNombre(nombrePersona);
    if (a.length === 0 || b.length === 0) return null;
    const enB = new Set(b);
    const comunes = a.filter((p)=>enB.has(p)).length;
    return Math.round(comunes / Math.min(a.length, b.length) * 100) / 100;
}
const UMBRAL_NO_COINCIDE = 0.5;

//# sourceMappingURL=nombre-coincidencia.util.js.map