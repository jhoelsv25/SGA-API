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
    get IA_DEFAULTS () {
        return IA_DEFAULTS;
    },
    get PROVEEDOR_IA () {
        return PROVEEDOR_IA;
    },
    get VARIABLE_IA_SESIONES () {
        return VARIABLE_IA_SESIONES;
    }
});
const PROVEEDOR_IA = Symbol("PROVEEDOR_IA");
const VARIABLE_IA_SESIONES = "sesion.ia_habilitada";
const IA_DEFAULTS = {
    NOMBRE_PROVEEDOR: "gateway",
    NOMBRE_PROVEEDOR_GEMINI: "gemini",
    MODELO_GATEWAY: "mistral/mistral-small-latest",
    MODELO_GEMINI: "gemini-3.8-flash",
    URL_BASE_GEMINI: "https://generativelanguage.googleapis.com/v1beta",
    TIMEOUT_MS: 45_000,
    TEMPERATURA_TEXTO: 0.4,
    TEMPERATURA_ESTRUCTURADA: 0.1
};

//# sourceMappingURL=ia.constants.js.map