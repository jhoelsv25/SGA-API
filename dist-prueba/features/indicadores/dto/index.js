"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./filtro-indicadores-query.dto"), exports);
_export_star(require("./indicador-calculado.dto"), exports);
_export_star(require("./tablero-indicadores-response.dto"), exports);
_export_star(require("./mis-indicadores-response.dto"), exports);
_export_star(require("./registrar-pretest.dto"), exports);
_export_star(require("./pretest-response.dto"), exports);
_export_star(require("./cerrar-medicion.dto"), exports);
_export_star(require("./nueva-version-medicion.dto"), exports);
_export_star(require("./medicion-response.dto"), exports);
_export_star(require("./comparacion-response.dto"), exports);
_export_star(require("./panel-general-response.dto"), exports);
_export_star(require("./mensaje-indicadores-response.dto"), exports);
_export_star(require("./exportar-indicadores-query.dto"), exports);
_export_star(require("./indicadores-apoyo.dto"), exports);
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