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
    get diasEntre () {
        return diasEntre;
    },
    get esFechaIso () {
        return esFechaIso;
    },
    get finDeMes () {
        return finDeMes;
    },
    get hoyEnColegio () {
        return hoyEnColegio;
    },
    get inicioDeMes () {
        return inicioDeMes;
    },
    get mensajeSiRangoInvalido () {
        return mensajeSiRangoInvalido;
    },
    get nombreBimestre () {
        return nombreBimestre;
    },
    get sumarDia () {
        return sumarDia;
    },
    get validarBimestres () {
        return validarBimestres;
    }
});
const _dayjs = /*#__PURE__*/ _interop_require_default(require("dayjs"));
const _timezone = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/timezone"));
const _utc = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/utc"));
const _constants = require("../constants");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
_dayjs.default.extend(_utc.default);
_dayjs.default.extend(_timezone.default);
const FECHA_ISO = /^\d{4}-\d{2}-\d{2}$/;
function esFechaIso(valor) {
    if (!FECHA_ISO.test(valor)) return false;
    const [anio, mes, dia] = valor.split("-").map(Number);
    const fecha = new Date(Date.UTC(anio, mes - 1, dia));
    return fecha.getUTCFullYear() === anio && fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia;
}
function hoyEnColegio() {
    return (0, _dayjs.default)().tz(_constants.ZONA_HORARIA_COLEGIO).format("YYYY-MM-DD");
}
function finDeMes(anio, mes) {
    const ultimo = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
    return `${anio}-${String(mes).padStart(2, "0")}-${String(ultimo).padStart(2, "0")}`;
}
function inicioDeMes(anio, mes) {
    return `${anio}-${String(mes).padStart(2, "0")}-01`;
}
function sumarDia(fecha) {
    const [anio, mes, dia] = fecha.split("-").map(Number);
    const cursor = new Date(Date.UTC(anio, mes - 1, dia));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    return cursor.toISOString().slice(0, 10);
}
function diasEntre(desde, hasta) {
    if (hasta < desde) return [];
    const dias = [];
    let cursor = desde;
    while(cursor <= hasta){
        dias.push(cursor);
        cursor = sumarDia(cursor);
    }
    return dias;
}
function mensajeSiRangoInvalido(inicio, fin, permitirMismoDia) {
    const invalido = permitirMismoDia ? fin < inicio : fin <= inicio;
    return invalido ? _constants.MENSAJES.fechasInvertidas : null;
}
function validarBimestres(anio, bimestres) {
    if (bimestres.length !== 4) {
        return _constants.MENSAJES.bimestresIncompletos;
    }
    const ordenados = [
        ...bimestres
    ].sort((a, b)=>a.numero - b.numero);
    const numeros = new Set(ordenados.map((b)=>b.numero));
    if (numeros.size !== 4 || ordenados.some((b, indice)=>b.numero !== indice + 1)) {
        return _constants.MENSAJES.bimestresIncompletos;
    }
    for (const bimestre of ordenados){
        const invertidas = mensajeSiRangoInvalido(bimestre.fechaInicio, bimestre.fechaFin, false);
        if (invertidas) return invertidas;
        if (bimestre.fechaInicio < anio.fechaInicio || bimestre.fechaFin > anio.fechaFin) {
            return _constants.MENSAJES.bimestreFuera;
        }
    }
    for(let indice = 1; indice < ordenados.length; indice++){
        if (ordenados[indice].fechaInicio <= ordenados[indice - 1].fechaFin) {
            return _constants.MENSAJES.bimestresSuperpuestos;
        }
    }
    return null;
}
function nombreBimestre(numero) {
    return _constants.NOMBRES_BIMESTRE[numero - 1] ?? String(numero);
}

//# sourceMappingURL=fechas-academicas.util.js.map