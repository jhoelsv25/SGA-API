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
    get ESTADOS_PENDIENTE () {
        return ESTADOS_PENDIENTE;
    },
    get MENSAJES_PENDIENTES () {
        return MENSAJES_PENDIENTES;
    },
    get MENU_PENDIENTES_PROYECTO () {
        return MENU_PENDIENTES_PROYECTO;
    }
});
const MENU_PENDIENTES_PROYECTO = "/admin/pendientes-proyecto";
const ESTADOS_PENDIENTE = [
    "pendiente",
    "en_curso",
    "resuelto",
    "descartado"
];
const MENSAJES_PENDIENTES = {
    NO_ENCONTRADO: "No se encontró el pendiente.",
    CODIGO_REPETIDO: "Ya existe un pendiente con ese código.",
    RESPUESTA_REQUERIDA: "Escribe la respuesta o el motivo antes de cerrar el pendiente."
};

//# sourceMappingURL=pendientes-proyecto.constants.js.map