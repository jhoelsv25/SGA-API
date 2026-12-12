/** Los valores están en la tabla del sistema `tipo_evento` (RF-026). */ "use strict";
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
    get MENSAJES () {
        return MENSAJES;
    },
    get MENU_CALENDARIO () {
        return _menurutasconstants.MENU_CALENDARIO;
    },
    get ZONA_HORARIA_COLEGIO () {
        return ZONA_HORARIA_COLEGIO;
    }
});
const _menurutasconstants = require("../../../common/constants/menu-rutas.constants");
const ZONA_HORARIA_COLEGIO = "America/Lima";
const MENSAJES = {
    fechasInvertidas: "La fecha de fin debe ser posterior a la fecha de inicio.",
    sesionesPendientes: "Se eliminaron las sesiones pendientes de esas fechas. Las sesiones ya firmadas se conservan.",
    eventoNoEncontrado: "Evento de calendario no encontrado.",
    fechaInvalida: "Indique una fecha válida (AAAA-MM-DD).",
    mesInvalido: "Indique un mes entre 1 y 12.",
    anioNoDisponible: "Un año planificado aún no inicia. No se puede consultar."
};

//# sourceMappingURL=calendario.constants.js.map