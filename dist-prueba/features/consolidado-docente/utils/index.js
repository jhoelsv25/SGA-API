"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./consolidado-calculos.util"), exports);
_export_star(require("./ficha-docente-pdf.util"), exports);
_export_star(require("./excel-consolidado.util"), exports);
_export_star(require("./horas-pedagogicas.util"), exports);
_export_star(require("./excel-seguimiento.util"), exports);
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