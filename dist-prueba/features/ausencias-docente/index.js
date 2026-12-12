"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./constants"), exports);
_export_star(require("./dto"), exports);
_export_star(require("./interfaces"), exports);
_export_star(require("./utils"), exports);
_export_star(require("./repositories"), exports);
_export_star(require("./services/ausencias-registro.service"), exports);
_export_star(require("./services/ausencias-correccion.service"), exports);
_export_star(require("./services/ausencias-consulta.service"), exports);
_export_star(require("./services/ausencias-docente.service"), exports);
_export_star(require("./controllers/ausencias-docente.controller"), exports);
_export_star(require("./ausencias-docente.module"), exports);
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