"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./indicadores-calculo.repository"), exports);
_export_star(require("./medicion.repository"), exports);
_export_star(require("./pretest.repository"), exports);
_export_star(require("./comparacion.repository"), exports);
_export_star(require("./panel.repository"), exports);
_export_star(require("./indicadores-apoyo.repository"), exports);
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