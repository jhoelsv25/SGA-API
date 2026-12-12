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
    get JORNADAS_VALIDAS () {
        return JORNADAS_VALIDAS;
    },
    get normalizarFechaIso () {
        return normalizarFechaIso;
    },
    get normalizarOpcion () {
        return normalizarOpcion;
    },
    get normalizarSexo () {
        return normalizarSexo;
    },
    get normalizarSiNo () {
        return normalizarSiNo;
    },
    get normalizarTipoDocumento () {
        return normalizarTipoDocumento;
    }
});
const _constants = require("../constants");
function limpiar(raw) {
    return raw.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[\s-]+/g, "_");
}
const ALIAS_TIPO_DOCUMENTO = {
    dni: "dni",
    ce: "carne_extranjeria",
    carne_extranjeria: "carne_extranjeria",
    carnet_extranjeria: "carne_extranjeria",
    carne_de_extranjeria: "carne_extranjeria",
    pasaporte: "pasaporte",
    partida_nacimiento: "partida_nacimiento",
    partida_de_nacimiento: "partida_nacimiento"
};
function normalizarTipoDocumento(raw) {
    if (!raw.trim()) return "dni";
    return ALIAS_TIPO_DOCUMENTO[limpiar(raw)] ?? null;
}
function normalizarSexo(raw) {
    const v = limpiar(raw);
    if (v === "m" || v === "masculino") return "M";
    if (v === "f" || v === "femenino") return "F";
    return null;
}
function normalizarOpcion(raw, lista) {
    const v = limpiar(raw);
    return lista.includes(v) ? v : null;
}
function normalizarSiNo(raw) {
    if (!raw.trim()) return false;
    const v = limpiar(raw);
    if (v === "si" || v === "true" || v === "1") return true;
    if (v === "no" || v === "false" || v === "0") return false;
    return null;
}
function normalizarFechaIso(raw) {
    const v = raw.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
    const d = new Date(`${v}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v) return null;
    return v;
}
const JORNADAS_VALIDAS = _constants.LISTAS_PLANTILLA.jornada;

//# sourceMappingURL=fila-normalizador.util.js.map