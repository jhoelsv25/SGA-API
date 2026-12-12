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
function mensajeSiRangoInvalido(inicio, fin) {
    return fin < inicio ? _constants.MENSAJES.fechasInvertidas : null;
}

//# sourceMappingURL=fechas-calendario.util.js.map