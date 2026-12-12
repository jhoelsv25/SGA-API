"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./asistencia-response.dto"), exports);
_export_star(require("./consulta-asistencia-query.dto"), exports);
_export_star(require("./guardar-asistencia.dto"), exports);
_export_star(require("./justificar-falta.dto"), exports);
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