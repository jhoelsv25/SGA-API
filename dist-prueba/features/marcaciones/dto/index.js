"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./identificar-kiosko.dto"), exports);
_export_star(require("./justificar-marcacion.dto"), exports);
_export_star(require("./marcacion-response.dto"), exports);
_export_star(require("./marcar-kiosko.dto"), exports);
_export_star(require("./registrar-marcacion-manual.dto"), exports);
_export_star(require("./reporte-marcaciones-query.dto"), exports);
_export_star(require("./control-diario.dto"), exports);
_export_star(require("./marcas-rechazadas.dto"), exports);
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