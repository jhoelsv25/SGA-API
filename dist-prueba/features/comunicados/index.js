"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./comunicados.module"), exports);
_export_star(require("./services/comunicados.service"), exports);
_export_star(require("./repositories/comunicados.repository"), exports);
_export_star(require("./dto"), exports);
_export_star(require("./interfaces"), exports);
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