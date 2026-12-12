"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
_export_star(require("./aula-actividad.service"), exports);
_export_star(require("./aula-calificaciones.service"), exports);
_export_star(require("./aula-contexto.helper"), exports);
_export_star(require("./aula-entregas.service"), exports);
_export_star(require("./aula-interaccion.service"), exports);
_export_star(require("./aula-materiales.service"), exports);
_export_star(require("./aula-recordatorios.service"), exports);
_export_star(require("./aula-servicios.factory"), exports);
_export_star(require("./aula-solicitudes.service"), exports);
_export_star(require("./aula-tareas.service"), exports);
_export_star(require("./aula-tareas-ia.service"), exports);
_export_star(require("./aula-unidades.service"), exports);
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