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
    get calcularHorasPedagogicas () {
        return calcularHorasPedagogicas;
    },
    get diasEntre () {
        return diasEntre;
    },
    get fechaDdMmYyyy () {
        return fechaDdMmYyyy;
    }
});
const redondear = (n)=>Math.round(n * 10) / 10;
function calcularHorasPedagogicas(minutosProgramados, minutosDictados, minutosHoraPedagogica) {
    if (minutosProgramados === null || minutosDictados === null || !minutosHoraPedagogica) {
        return {
            horasProgramadas: null,
            horasDictadas: null,
            horasPerdidas: null,
            minutosNoDictados: null
        };
    }
    const noDictados = Math.max(0, minutosProgramados - minutosDictados);
    return {
        horasProgramadas: redondear(minutosProgramados / minutosHoraPedagogica),
        horasDictadas: redondear(minutosDictados / minutosHoraPedagogica),
        horasPerdidas: redondear(noDictados / minutosHoraPedagogica),
        minutosNoDictados: noDictados
    };
}
function fechaDdMmYyyy(fecha) {
    const [anio, mes, dia] = fecha.slice(0, 10).split("-");
    return `${dia}/${mes}/${anio}`;
}
function diasEntre(desde, hasta) {
    const ms = Date.parse(`${hasta.slice(0, 10)}T00:00:00Z`) - Date.parse(`${desde.slice(0, 10)}T00:00:00Z`);
    return Math.max(0, Math.round(ms / 86_400_000));
}

//# sourceMappingURL=horas-pedagogicas.util.js.map