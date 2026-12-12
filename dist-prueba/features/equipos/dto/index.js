"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./create-equipo.dto"), exports);
_export_star(require("./update-equipo.dto"), exports);
_export_star(require("./equipo-response.dto"), exports);
_export_star(require("./autorizar-equipo-response.dto"), exports);
_export_star(require("./validar-equipo-response.dto"), exports);
_export_star(require("./solicitud-kiosko.dto"), exports);
_export_star(require("./llave-kiosko.dto"), exports);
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