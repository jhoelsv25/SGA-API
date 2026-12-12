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
    get MENSAJES_CIERRE () {
        return MENSAJES_CIERRE;
    },
    get MENU_AUTORIZACIONES_BIMESTRE () {
        return MENU_AUTORIZACIONES_BIMESTRE;
    },
    get ROL_AUTORIZA_BIMESTRE () {
        return ROL_AUTORIZA_BIMESTRE;
    }
});
const MENU_AUTORIZACIONES_BIMESTRE = "/admin/autorizaciones-bimestre";
const ROL_AUTORIZA_BIMESTRE = "Director";
const MENSAJES_CIERRE = {
    BIMESTRE_CERRADO: "El bimestre está cerrado. Para modificar sus datos se necesita la autorización del Director.",
    PERIODO_NO_ENCONTRADO: "Bimestre no encontrado.",
    SOLO_CERRADO: "Solo se autoriza un bimestre cerrado.",
    ANIO_CERRADO: "El año escolar está cerrado. El Administrador debe reabrirlo antes de autorizar cambios en un bimestre.",
    PLAZO_PASADO: "La fecha límite no puede ser anterior a hoy.",
    YA_AUTORIZADO: "Ese bimestre ya tiene una autorización vigente.",
    AUTORIZACION_NO_VIGENTE: "La autorización no existe o ya no está vigente.",
    AUTORIZADO: "Bimestre abierto para correcciones hasta la fecha indicada.",
    REVOCADO: "Autorización retirada: el bimestre vuelve a estar cerrado."
};

//# sourceMappingURL=index.js.map