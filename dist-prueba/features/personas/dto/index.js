"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./create-persona.dto"), exports);
_export_star(require("./update-persona.dto"), exports);
_export_star(require("./persona-response.dto"), exports);
_export_star(require("./persona-query.dto"), exports);
_export_star(require("./persona-search.dto"), exports);
_export_star(require("./historial-correccion.dto"), exports);
_export_star(require("./change-cargo.dto"), exports);
_export_star(require("./baja-ficha.dto"), exports);
_export_star(require("./ocr-documento-persona.dto"), exports);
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