"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./dashboard-admin.repository"), exports);
_export_star(require("./dashboard-directivo.repository"), exports);
_export_star(require("./dashboard-docente.repository"), exports);
_export_star(require("./dashboard-estudiante.repository"), exports);
_export_star(require("./dashboard-referencia.repository"), exports);
_export_star(require("./dashboard-secretaria.repository"), exports);
_export_star(require("./dashboard.repository"), exports);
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