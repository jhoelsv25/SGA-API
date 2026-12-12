"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./cors.config"), exports);
_export_star(require("./csrf.config"), exports);
_export_star(require("./swagger.config"), exports);
_export_star(require("./envs"), exports);
_export_star(require("./logger.config"), exports);
_export_star(require("./uploads-proteccion.config"), exports);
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