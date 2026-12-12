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
    get construirCredencialEmitida () {
        return construirCredencialEmitida;
    },
    get getBool () {
        return getBool;
    },
    get getNum () {
        return getNum;
    },
    get getOptStr () {
        return getOptStr;
    },
    get getStr () {
        return getStr;
    },
    get parsearFechaIngreso () {
        return parsearFechaIngreso;
    },
    get parsearJornadaHorasDocente () {
        return parsearJornadaHorasDocente;
    },
    get parsearParentescoApoderado () {
        return parsearParentescoApoderado;
    },
    get parsearPersonaDeFila () {
        return parsearPersonaDeFila;
    },
    get parsearTipoContratoDocente () {
        return parsearTipoContratoDocente;
    }
});
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _constants = require("../../docentes/constants");
const _filanormalizadorutil = require("./fila-normalizador.util");
function getStr(obj, ...keys) {
    for (const k of keys){
        const val = obj[k];
        if (typeof val === "string") {
            const trimmed = val.trim();
            if (trimmed.length > 0) return trimmed;
        } else if (typeof val === "number" || typeof val === "boolean") {
            return String(val).trim();
        }
    }
    return "";
}
function getOptStr(obj, ...keys) {
    const val = getStr(obj, ...keys);
    return val.length > 0 ? val : undefined;
}
function getNum(obj, defaultVal, ...keys) {
    for (const k of keys){
        const val = obj[k];
        if (val !== undefined && val !== null) {
            const num = Number(val);
            if (!Number.isNaN(num)) return num;
        }
    }
    return defaultVal;
}
function getBool(obj, ...keys) {
    for (const k of keys){
        const val = obj[k];
        if (val === true) return true;
        if (typeof val === "string") {
            const lower = val.trim().toLowerCase();
            if (lower === "si" || lower === "sí" || lower === "true" || lower === "1") return true;
        }
    }
    return false;
}
function parsearTipoContratoDocente(datos) {
    const raw = getStr(datos, "tipoContrato", "tipo_contrato").toLowerCase();
    return _constants.TIPOS_CONTRATO.includes(raw) ? raw : "nombrado";
}
function parsearJornadaHorasDocente(datos) {
    const raw = getNum(datos, 30, "jornada", "jornadaHoras");
    return raw === 20 || raw === 24 || raw === 40 ? raw : 30;
}
function parsearParentescoApoderado(datos, parentescos) {
    // El valor ya se validó contra la tabla en el análisis de la fila
    return (0, _filanormalizadorutil.normalizarOpcion)(getStr(datos, "parentesco"), parentescos) ?? "madre";
}
function parsearFechaIngreso(datos) {
    return getOptStr(datos, "fechaIngreso", "fecha_ingreso") || (0, _marcacionreglasutil.fechaEnColegio)();
}
function construirCredencialEmitida(params) {
    return {
        nombreCompleto: params.nombreCompleto,
        numeroDocumento: params.numeroDocumento,
        tipoRol: params.tipoRol,
        nombreUsuario: params.nombreUsuario,
        tempPassword: params.tempPassword || undefined,
        codigoCredencial: params.codigoCredencial,
        pin: params.pin
    };
}
function parsearPersonaDeFila(datos) {
    const tipoDocumento = (0, _filanormalizadorutil.normalizarTipoDocumento)(getStr(datos, "tipoDocumento", "tipo_documento")) ?? "dni";
    const numeroDocumento = getStr(datos, "numeroDocumento", "numero_documento");
    const nombres = getStr(datos, "nombres");
    const apellidoPaterno = getStr(datos, "apellidoPaterno", "apellido_paterno");
    const apellidoMaterno = getOptStr(datos, "apellidoMaterno", "apellido_materno");
    const sexo = (0, _filanormalizadorutil.normalizarSexo)(getStr(datos, "sexo")) ?? "M";
    const fechaNacimiento = getOptStr(datos, "fechaNacimiento", "fecha_nacimiento");
    const celular = getOptStr(datos, "celular");
    const correo = getOptStr(datos, "correo");
    const direccion = getOptStr(datos, "direccion");
    const distrito = getOptStr(datos, "distrito");
    return {
        tipoDocumento,
        numeroDocumento,
        nombres,
        apellidoPaterno,
        apellidoMaterno,
        sexo,
        fechaNacimiento,
        celular,
        correo,
        direccion,
        distrito
    };
}

//# sourceMappingURL=fila-parser.util.js.map