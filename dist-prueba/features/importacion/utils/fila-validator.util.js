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
    get validarCamposObligatoriosPersona () {
        return validarCamposObligatoriosPersona;
    },
    get validarEstructuraPersonaFila () {
        return validarEstructuraPersonaFila;
    },
    get validarFechaNacimientoNoFutura () {
        return validarFechaNacimientoNoFutura;
    },
    get validarFormatoDni () {
        return validarFormatoDni;
    },
    get validarPersonaFila () {
        return validarPersonaFila;
    }
});
const _constants = require("../constants");
const _filanormalizadorutil = require("./fila-normalizador.util");
const _filaparserutil = require("./fila-parser.util");
function validarCamposObligatoriosPersona(numeroDocumento, nombres, apellidoPaterno) {
    if (!numeroDocumento || !nombres || !apellidoPaterno) {
        return {
            esValida: false,
            mensaje: "Faltan datos obligatorios (documento, nombres o apellido paterno)."
        };
    }
    return {
        esValida: true
    };
}
function validarFormatoDni(tipoDocumento, numeroDocumento) {
    if (tipoDocumento === "dni" && !/^[0-9]{8}$/.test(numeroDocumento)) {
        return {
            esValida: false,
            mensaje: _constants.IMPORTACION_MESSAGES.DNI_INVALIDO
        };
    }
    return {
        esValida: true
    };
}
function validarFechaNacimientoNoFutura(fechaNacimiento) {
    if (fechaNacimiento) {
        const fechaNac = new Date(fechaNacimiento);
        if (!Number.isNaN(fechaNac.getTime()) && fechaNac > new Date()) {
            return {
                esValida: false,
                mensaje: _constants.IMPORTACION_MESSAGES.FECHA_NACIMIENTO_FUTURA
            };
        }
    }
    return {
        esValida: true
    };
}
function validarEstructuraPersonaFila(tipoDocumento, numeroDocumento, nombres, apellidoPaterno, fechaNacimiento) {
    const obligatorios = validarCamposObligatoriosPersona(numeroDocumento, nombres, apellidoPaterno);
    if (!obligatorios.esValida) return obligatorios;
    const formatoDni = validarFormatoDni(tipoDocumento, numeroDocumento);
    if (!formatoDni.esValida) return formatoDni;
    const fechaVal = validarFechaNacimientoNoFutura(fechaNacimiento);
    if (!fechaVal.esValida) return fechaVal;
    return {
        esValida: true
    };
}
function validarPersonaFila(datos) {
    const tipoDocumento = (0, _filanormalizadorutil.normalizarTipoDocumento)((0, _filaparserutil.getStr)(datos, "tipoDocumento", "tipo_documento"));
    if (!tipoDocumento) {
        return {
            esValida: false,
            mensaje: _constants.IMPORTACION_MESSAGES.TIPO_DOCUMENTO_INVALIDO
        };
    }
    if (!(0, _filanormalizadorutil.normalizarSexo)((0, _filaparserutil.getStr)(datos, "sexo"))) {
        return {
            esValida: false,
            mensaje: _constants.IMPORTACION_MESSAGES.SEXO_INVALIDO
        };
    }
    const numeroDocumento = (0, _filaparserutil.getStr)(datos, "numeroDocumento", "numero_documento");
    const nombres = (0, _filaparserutil.getStr)(datos, "nombres");
    const apellidoPaterno = (0, _filaparserutil.getStr)(datos, "apellidoPaterno", "apellido_paterno");
    const fechaNacimiento = (0, _filaparserutil.getOptStr)(datos, "fechaNacimiento", "fecha_nacimiento");
    const validacion = validarEstructuraPersonaFila(tipoDocumento, numeroDocumento, nombres, apellidoPaterno, fechaNacimiento);
    if (!validacion.esValida) {
        return {
            esValida: false,
            mensaje: validacion.mensaje || "Datos de persona inválidos."
        };
    }
    return {
        esValida: true,
        tipoDocumento: tipoDocumento,
        numeroDocumento,
        nombres,
        apellidoPaterno,
        fechaNacimiento
    };
}

//# sourceMappingURL=fila-validator.util.js.map