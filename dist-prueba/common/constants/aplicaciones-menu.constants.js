/**
 * Aplicaciones (clientes) donde se muestra una opción de menú: `menus.aplicaciones`.
 * - `web`: el portal web.
 * - `escritorio`: la aplicación de escritorio.
 * - `app`: la aplicación móvil (aún sin uso).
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
    get APLICACIONES_MENU () {
        return APLICACIONES_MENU;
    },
    get APLICACIONES_MENU_POR_DEFECTO () {
        return APLICACIONES_MENU_POR_DEFECTO;
    }
});
const APLICACIONES_MENU = [
    "web",
    "escritorio",
    "app"
];
const APLICACIONES_MENU_POR_DEFECTO = [
    "web"
];

//# sourceMappingURL=aplicaciones-menu.constants.js.map