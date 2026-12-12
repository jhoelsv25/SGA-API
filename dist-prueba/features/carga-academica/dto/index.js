"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./asignar-docente.dto"), exports);
_export_star(require("./carga-academica-item.dto"), exports);
_export_star(require("./carga-academica-response.dto"), exports);
_export_star(require("./curso-docente-item.dto"), exports);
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