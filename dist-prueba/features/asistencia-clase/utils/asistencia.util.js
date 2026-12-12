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
    get diasConClases () {
        return diasConClases;
    },
    get faltasAlColegio () {
        return faltasAlColegio;
    },
    get resumirEstados () {
        return resumirEstados;
    }
});
const _dayjs = /*#__PURE__*/ _interop_require_default(require("dayjs"));
const _utc = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/utc"));
const _utils = require("../../marcaciones/utils");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
_dayjs.default.extend(_utc.default);
function resumirEstados(estados) {
    const resumen = {
        presentes: 0,
        tardanzas: 0,
        faltas: 0,
        faltasJustificadas: 0
    };
    for (const estado of estados){
        if (estado === "presente") resumen.presentes++;
        else if (estado === "tardanza") resumen.tardanzas++;
        else if (estado === "falta") resumen.faltas++;
        else resumen.faltasJustificadas++;
    }
    return resumen;
}
function diasEntreFechas(desde, hasta) {
    const dias = [];
    let cursor = _dayjs.default.utc(desde);
    const fin = _dayjs.default.utc(hasta);
    while(!cursor.isAfter(fin)){
        dias.push(cursor.format("YYYY-MM-DD"));
        cursor = cursor.add(1, "day");
    }
    return dias;
}
function diasConClases(desde, hasta, hoy, diasLaborables, suspensiones) {
    const limite = hasta < hoy ? hasta : _dayjs.default.utc(hoy).subtract(1, "day").format("YYYY-MM-DD");
    if (limite < desde) return [];
    return diasEntreFechas(desde, limite).filter((dia)=>(0, _utils.esDiaLaborable)(dia, diasLaborables) && !suspensiones.some((s)=>s.fechaInicio <= dia && dia <= s.fechaFin));
}
function faltasAlColegio(dias, fechasConEntrada, matriculadoDesde, retiradoDesde) {
    return dias.filter((dia)=>dia >= matriculadoDesde && (retiradoDesde === null || dia < retiradoDesde) && !fechasConEntrada.has(dia));
}

//# sourceMappingURL=asistencia.util.js.map