/**
 * Genera el código correlativo único anual de matrícula según RF-009:
 * Formato: YYYY-000001 (Año + correlativo de 6 dígitos)
 */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "generarCodigoMatricula", {
    enumerable: true,
    get: function() {
        return generarCodigoMatricula;
    }
});
function generarCodigoMatricula(anio, correlativo) {
    const numeroPadded = String(correlativo).padStart(6, "0");
    return `${anio}-${numeroPadded}`;
}

//# sourceMappingURL=codigo-matricula.util.js.map