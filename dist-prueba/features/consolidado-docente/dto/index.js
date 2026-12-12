"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./generar-consolidado.dto"), exports);
_export_star(require("./actualizar-decision.dto"), exports);
_export_star(require("./cerrar-consolidado.dto"), exports);
_export_star(require("./solicitar-revision.dto"), exports);
_export_star(require("./resolver-solicitud-revision.dto"), exports);
_export_star(require("./consolidado-query.dto"), exports);
_export_star(require("./compromiso.dto"), exports);
_export_star(require("./seguimiento-reportes.dto"), exports);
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