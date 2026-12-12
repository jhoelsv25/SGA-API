"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./anio-academico-response.dto"), exports);
_export_star(require("./create-anio-academico.dto"), exports);
_export_star(require("./guardar-bimestres.dto"), exports);
_export_star(require("./reabrir-anio.dto"), exports);
_export_star(require("./update-anio-academico.dto"), exports);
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