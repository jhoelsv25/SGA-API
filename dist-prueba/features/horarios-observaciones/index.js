"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./horarios-observaciones.module"), exports);
_export_star(require("./horarios-observaciones.service"), exports);
_export_star(require("./horarios-observaciones.controller"), exports);
_export_star(require("./dto"), exports);
_export_star(require("./repositories"), exports);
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