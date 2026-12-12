"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./sesiones-clase.repository"), exports);
_export_star(require("./sesiones-firmas.repository"), exports);
_export_star(require("./sesiones-justificaciones.repository"), exports);
_export_star(require("./sesiones-lectura.repository"), exports);
_export_star(require("./sesiones-comentarios.repository"), exports);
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