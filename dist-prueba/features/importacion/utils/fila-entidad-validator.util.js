"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get validarCamposApoderadoFila () {
        return validarCamposApoderadoFila;
    },
    get validarCamposDocenteFila () {
        return validarCamposDocenteFila;
    },
    get validarCamposEstudianteFila () {
        return validarCamposEstudianteFila;
    }
});
const _constants = require("../constants");
const _filanormalizadorutil = require("./fila-normalizador.util");
const _filaparserutil = require("./fila-parser.util");
const OK = {
    esValida: true
};
function error(mensaje) {
    return {
        esValida: false,
        mensaje
    };
}
function validarFechaIngreso(datos) {
    const raw = (0, _filaparserutil.getStr)(datos, "fechaIngreso", "fecha_ingreso");
    if (!raw) return error("La fecha de ingreso es obligatoria.");
    if (!(0, _filanormalizadorutil.normalizarFechaIso)(raw)) {
        return error("La fecha de ingreso no es válida. Use día/mes/año (por ejemplo 01/03/2027).");
    }
    return OK;
}
function validarCamposDocenteFila(datos) {
    const contrato = (0, _filaparserutil.getStr)(datos, "tipoContrato", "tipo_contrato");
    if (!contrato) return error("El tipo de contrato es obligatorio.");
    if (!(0, _filanormalizadorutil.normalizarOpcion)(contrato, _constants.LISTAS_PLANTILLA.tipoContrato)) {
        return error(`El tipo de contrato debe ser: ${_constants.LISTAS_PLANTILLA.tipoContrato.join(", ")}.`);
    }
    const jornada = (0, _filaparserutil.getStr)(datos, "jornada", "jornadaHoras");
    if (!jornada) return error("La jornada es obligatoria.");
    if (!_filanormalizadorutil.JORNADAS_VALIDAS.includes(jornada)) {
        return error(`La jornada debe ser: ${_filanormalizadorutil.JORNADAS_VALIDAS.join(", ")} horas.`);
    }
    return validarFechaIngreso(datos);
}
function validarCamposEstudianteFila(datos) {
    const ingreso = validarFechaIngreso(datos);
    if (!ingreso.esValida) return ingreso;
    const discapacidad = (0, _filanormalizadorutil.normalizarSiNo)((0, _filaparserutil.getStr)(datos, "tieneDiscapacidad", "tiene_discapacidad"));
    if (discapacidad === null) return error("«¿Tiene discapacidad?» debe ser SI o NO.");
    if (!discapacidad && (0, _filaparserutil.getOptStr)(datos, "detalleDiscapacidad", "detalle_discapacidad")) {
        return error("Indique el detalle solo si el estudiante tiene discapacidad.");
    }
    return OK;
}
function validarCamposApoderadoFila(datos, parentescos) {
    const parentesco = (0, _filaparserutil.getStr)(datos, "parentesco");
    if (!parentesco) return error("El parentesco es obligatorio.");
    if (!(0, _filanormalizadorutil.normalizarOpcion)(parentesco, parentescos)) {
        return error(`El parentesco debe ser: ${parentescos.join(", ")}.`);
    }
    if ((0, _filanormalizadorutil.normalizarSiNo)((0, _filaparserutil.getStr)(datos, "esPrincipal", "es_principal")) === null) {
        return error("«¿Es apoderado principal?» debe ser SI o NO.");
    }
    return OK;
}

//# sourceMappingURL=fila-entidad-validator.util.js.map