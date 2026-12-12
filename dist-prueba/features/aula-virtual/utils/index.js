"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./material-reglas.util"), exports);
_export_star(require("./tarea-reglas.util"), exports);
_export_star(require("./excel-libro-notas.util"), exports);
_export_star(require("./interaccion-reglas.util"), exports);
_export_star(require("./interaccion-adjuntos.util"), exports);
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