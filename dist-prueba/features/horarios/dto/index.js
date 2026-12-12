"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./create-bloque-horario.dto"), exports);
_export_star(require("./crear-bloques-lote.dto"), exports);
_export_star(require("./update-bloque-horario.dto"), exports);
_export_star(require("./bloque-horario-response.dto"), exports);
_export_star(require("./resumen-horas-curso.dto"), exports);
_export_star(require("./bloque-mutacion-response.dto"), exports);
_export_star(require("./listar-por-seccion-response.dto"), exports);
_export_star(require("./grilla-propuesta-response.dto"), exports);
_export_star(require("./copiar-horario-response.dto"), exports);
_export_star(require("./bloque-docente-response.dto"), exports);
_export_star(require("./mi-horario-response.dto"), exports);
_export_star(require("./horario-estudiante-response.dto"), exports);
_export_star(require("./proponer-horario-ia.dto"), exports);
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