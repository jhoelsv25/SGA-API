"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./registrar-ausencia.dto"), exports);
_export_star(require("./corregir-ausencia.dto"), exports);
_export_star(require("./anular-ausencia.dto"), exports);
_export_star(require("./descargo-ausencia.dto"), exports);
_export_star(require("./filtro-ausencias.dto"), exports);
_export_star(require("./ausencia-response.dto"), exports);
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