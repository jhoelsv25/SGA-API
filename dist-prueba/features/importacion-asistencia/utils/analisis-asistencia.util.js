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
    get analizarDia () {
        return analizarDia;
    },
    get depurarMarcas () {
        return depurarMarcas;
    },
    get totalizarTardanzas () {
        return totalizarTardanzas;
    }
});
const _utils = require("../../marcaciones/utils");
const MEDIODIA = 12 * 60;
function depurarMarcas(marcas, minutosRebote) {
    const ordenadas = [
        ...new Set(marcas)
    ].sort((a, b)=>(0, _utils.minutosDelDia)(a) - (0, _utils.minutosDelDia)(b));
    const depuradas = [];
    for (const hora of ordenadas){
        const anterior = depuradas[depuradas.length - 1];
        if (anterior !== undefined && (0, _utils.minutosDelDia)(hora) - (0, _utils.minutosDelDia)(anterior) < minutosRebote) continue;
        depuradas.push(hora);
    }
    return depuradas;
}
/** Con una sola marca: es la entrada si queda más cerca de la hora de entrada que de la de salida. */ function marcaUnicaEsEntrada(hora, referencia) {
    const minuto = (0, _utils.minutosDelDia)(hora);
    if (referencia.entradaEsperada && referencia.salidaEsperada) {
        const mitad = ((0, _utils.minutosDelDia)(referencia.entradaEsperada) + (0, _utils.minutosDelDia)(referencia.salidaEsperada)) / 2;
        return minuto < mitad;
    }
    return minuto < MEDIODIA;
}
function analizarDia(fecha, marcasCrudas, referencia, toleranciaMin, minutosRebote) {
    const marcas = [
        ...new Set(marcasCrudas)
    ].sort((a, b)=>(0, _utils.minutosDelDia)(a) - (0, _utils.minutosDelDia)(b));
    const base = {
        fecha,
        marcas,
        entradaEsperada: referencia.entradaEsperada?.slice(0, 5) ?? null,
        salidaEsperada: referencia.salidaEsperada?.slice(0, 5) ?? null
    };
    const utiles = depurarMarcas(marcas, minutosRebote);
    if (utiles.length === 0) {
        return {
            ...base,
            entrada: null,
            salida: null,
            minutosTardanza: 0,
            estado: "sin_marcas"
        };
    }
    let entrada;
    let salida;
    if (utiles.length === 1) {
        const esEntrada = marcaUnicaEsEntrada(utiles[0], referencia);
        entrada = esEntrada ? utiles[0] : null;
        salida = esEntrada ? null : utiles[0];
    } else {
        entrada = utiles[0];
        salida = utiles[utiles.length - 1];
    }
    if (!referencia.calculaTardanza || !referencia.entradaEsperada) {
        return {
            ...base,
            entrada,
            salida,
            minutosTardanza: 0,
            estado: "sin_referencia"
        };
    }
    if (!entrada) {
        return {
            ...base,
            entrada,
            salida,
            minutosTardanza: 0,
            estado: "sin_entrada"
        };
    }
    const retraso = (0, _utils.minutosDelDia)(entrada) - (0, _utils.minutosDelDia)(referencia.entradaEsperada);
    if (retraso > toleranciaMin) {
        return {
            ...base,
            entrada,
            salida,
            minutosTardanza: retraso,
            estado: "tardanza"
        };
    }
    return {
        ...base,
        entrada,
        salida,
        minutosTardanza: 0,
        estado: "puntual"
    };
}
function totalizarTardanzas(dias, tardanzasPorDescuento) {
    const tardias = dias.filter((d)=>d.estado === "tardanza").sort((a, b)=>a.fecha.localeCompare(b.fecha));
    const tardanzas = tardias.length;
    const diasDescuento = tardanzasPorDescuento > 0 ? Math.floor(tardanzas / tardanzasPorDescuento) : 0;
    const tardanzasSueltas = tardanzas - diasDescuento * Math.max(tardanzasPorDescuento, 0);
    const minutosSueltas = tardias.slice(tardanzas - tardanzasSueltas).reduce((suma, d)=>suma + d.minutosTardanza, 0);
    return {
        tardanzas,
        minutosTotales: tardias.reduce((suma, d)=>suma + d.minutosTardanza, 0),
        diasDescuento,
        tardanzasSueltas,
        minutosSueltas
    };
}

//# sourceMappingURL=analisis-asistencia.util.js.map