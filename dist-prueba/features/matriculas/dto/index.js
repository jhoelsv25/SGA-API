"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./crear-matricula.dto"), exports);
_export_star(require("./matricula-masiva.dto"), exports);
_export_star(require("./retirar-matricula.dto"), exports);
_export_star(require("./trasladar-matricula.dto"), exports);
_export_star(require("./cambiar-seccion.dto"), exports);
_export_star(require("./matricula-query.dto"), exports);
_export_star(require("./matricula-response.dto"), exports);
_export_star(require("./matricula-lote.dto"), exports);
_export_star(require("./promocion.dto"), exports);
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