"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./anio-lectivo.constants"), exports);
_export_star(require("./anio-lectivo-cls.service"), exports);
_export_star(require("./anio-lectivo.module"), exports);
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