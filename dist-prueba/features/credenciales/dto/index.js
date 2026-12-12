"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./accesos.dto"), exports);
_export_star(require("./reemitir-credencial.dto"), exports);
_export_star(require("./cambiar-pin.dto"), exports);
_export_star(require("./credencial-response.dto"), exports);
_export_star(require("./clave-marcado.dto"), exports);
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