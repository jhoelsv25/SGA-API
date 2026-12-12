"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./apoderados-import.service"), exports);
_export_star(require("./carga-academica-import.service"), exports);
_export_star(require("./docentes-import.service"), exports);
_export_star(require("./estudiantes-import.service"), exports);
_export_star(require("./fotos-import.service"), exports);
_export_star(require("./horarios-import.service"), exports);
_export_star(require("./lote-temporal-import.service"), exports);
_export_star(require("./matriculas-import.service"), exports);
_export_star(require("./personas-import.service"), exports);
_export_star(require("./trabajos-import.service"), exports);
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