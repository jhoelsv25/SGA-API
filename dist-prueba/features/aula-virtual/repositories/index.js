"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./aula-acceso.repository"), exports);
_export_star(require("./aula-actividad.repository"), exports);
_export_star(require("./aula-entregas.repository"), exports);
_export_star(require("./aula-interaccion.repository"), exports);
_export_star(require("./aula-materiales.repository"), exports);
_export_star(require("./aula-tareas.repository"), exports);
_export_star(require("./aula-virtual.repository"), exports);
function _export_star(from, to) {
    Object.keys(from).forEach(function(k) {
        if (k !== "default" && !Object.prototype.hasOwnProperty.call(to, k)) {
            Object.defineProperty(to, k, {
                enumerable: true,
                get: function() {
                    return from[k];
                }
            });
        }
    });
    return from;
}

//# sourceMappingURL=index.js.map