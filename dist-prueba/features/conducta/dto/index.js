"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./crear-incidencia.dto"), exports);
_export_star(require("./actualizar-incidencia.dto"), exports);
_export_star(require("./anular-incidencia.dto"), exports);
_export_star(require("./crear-observacion.dto"), exports);
_export_star(require("./query-conducta.dto"), exports);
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