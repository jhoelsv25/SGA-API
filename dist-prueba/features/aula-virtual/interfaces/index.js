"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./aula-materiales.interface"), exports);
_export_star(require("./aula-tareas.interface"), exports);
_export_star(require("./aula-interaccion.interface"), exports);
_export_star(require("./aula-virtual.repository.interface"), exports);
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