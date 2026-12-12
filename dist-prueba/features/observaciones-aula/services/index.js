"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./instrumento-observacion.service"), exports);
_export_star(require("./mis-observaciones.service"), exports);
_export_star(require("./observaciones-comun.service"), exports);
_export_star(require("./observaciones-ejecucion.service"), exports);
_export_star(require("./observaciones-notas.service"), exports);
_export_star(require("./observaciones-programacion.service"), exports);
_export_star(require("./observaciones-reporte.service"), exports);
_export_star(require("./observaciones-retroalimentacion.service"), exports);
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