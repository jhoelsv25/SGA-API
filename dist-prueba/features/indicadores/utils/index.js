"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./calculo-indicadores.util"), exports);
_export_star(require("./excel-indicadores.util"), exports);
_export_star(require("./pdf-indicadores.util"), exports);
_export_star(require("./indicadores-apoyo.util"), exports);
_export_star(require("./excel-apoyo.util"), exports);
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