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
    get formatearMinutosAHrsMin () {
        return formatearMinutosAHrsMin;
    },
    get puedeGenerarConsolidadoPeriodo () {
        return puedeGenerarConsolidadoPeriodo;
    }
});
const _constants = require("../constants");
function formatearMinutosAHrsMin(minutos) {
    if (!minutos || minutos <= 0) {
        return "0 min";
    }
    const horas = Math.floor(minutos / 60);
    const min = minutos % 60;
    if (horas > 0) {
        return `${horas} h ${min} min`;
    }
    return `${min} min`;
}
function puedeGenerarConsolidadoPeriodo(fechaFin, estadoPeriodo, fechaActual) {
    if (estadoPeriodo === "cerrado") {
        return true;
    }
    const fin = new Date(fechaFin);
    const actual = new Date(fechaActual);
    if (actual >= fin) {
        return true;
    }
    const diffTiempo = fin.getTime() - actual.getTime();
    const diffDias = Math.ceil(diffTiempo / (1000 * 60 * 60 * 24));
    return diffDias <= _constants.DIAS_ULTIMA_SEMANA_BIMESTRE;
}

//# sourceMappingURL=consolidado-calculos.util.js.map