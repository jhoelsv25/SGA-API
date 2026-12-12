"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./dto"), exports);
_export_star(require("./repositories/grados.repository"), exports);
_export_star(require("./grados.service"), exports);
_export_star(require("./grados.controller"), exports);
_export_star(require("./grados.module"), exports);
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