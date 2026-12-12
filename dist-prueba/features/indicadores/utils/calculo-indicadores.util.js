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
    get calcularRatioPorcentaje () {
        return calcularRatioPorcentaje;
    },
    get estructurarCsp () {
        return estructurarCsp;
    },
    get estructurarIgm () {
        return estructurarIgm;
    },
    get estructurarIsa () {
        return estructurarIsa;
    },
    get formatearPorcentaje () {
        return formatearPorcentaje;
    },
    get redondear2Decimales () {
        return redondear2Decimales;
    }
});
const _constants = require("../constants");
function redondear2Decimales(valor) {
    return Math.round((valor + Number.EPSILON) * 100) / 100;
}
function formatearPorcentaje(valor) {
    if (valor === null || valor === undefined || Number.isNaN(valor)) {
        return "Sin datos";
    }
    return `${valor.toFixed(2)} %`;
}
function calcularRatioPorcentaje(numerador, denominador) {
    if (denominador <= 0 || Number.isNaN(numerador) || Number.isNaN(denominador)) {
        return null;
    }
    return redondear2Decimales(numerador / denominador * 100);
}
function estructurarCsp(conteo, enCurso) {
    const planificadas = Number(conteo.planificadas ?? 0);
    const cumplidas = Number(conteo.cumplidas ?? 0);
    const parciales = Number(conteo.parciales ?? 0);
    const noCumplidas = Number(conteo.noCumplidas ?? 0);
    const justificadas = Number(conteo.justificadas ?? 0);
    const numerador = cumplidas + parciales;
    const denominadorEfectivo = planificadas - justificadas;
    const sinDatos = planificadas === 0 || denominadorEfectivo <= 0;
    const porcentaje = sinDatos ? null : calcularRatioPorcentaje(numerador, denominadorEfectivo);
    const porcentajeTexto = formatearPorcentaje(porcentaje);
    const desglose = {
        planificadas,
        cumplidas,
        parciales,
        noCumplidas,
        justificadas,
        denominadorEfectivo: Math.max(0, denominadorEfectivo)
    };
    const resultado = {
        indicador: "CSP",
        nombre: _constants.METADATA_INDICADORES.CSP.nombre,
        dimension: _constants.METADATA_INDICADORES.CSP.dimension,
        formula: _constants.METADATA_INDICADORES.CSP.formula,
        numerador,
        denominador: Math.max(0, denominadorEfectivo),
        porcentaje,
        porcentajeTexto,
        enCurso,
        sinDatos,
        desglose
    };
    if (sinDatos) {
        resultado.mensajeSinDatos = _constants.MENSAJES_INDICADORES.SIN_DATOS;
    }
    return resultado;
}
function estructurarIsa(conteo, enCurso) {
    const programadas = Number(conteo.programadas ?? 0);
    const publicadasATiempo = Number(conteo.publicadasATiempo ?? 0);
    const publicadasFueraDePlazo = Number(conteo.publicadasFueraDePlazo ?? 0);
    const pendientes = Number(conteo.pendientes ?? 0);
    const vistasPorFamilia = Number(conteo.vistasPorFamilia ?? 0);
    const sinDatos = programadas === 0;
    const porcentaje = sinDatos ? null : calcularRatioPorcentaje(publicadasATiempo, programadas);
    const porcentajeTexto = formatearPorcentaje(porcentaje);
    const porcentajeVistasFamilia = programadas > 0 ? calcularRatioPorcentaje(vistasPorFamilia, programadas) ?? 0 : 0;
    const desglose = {
        programadas,
        publicadasATiempo,
        publicadasFueraDePlazo,
        pendientes,
        vistasPorFamilia,
        porcentajeVistasFamilia
    };
    const resultado = {
        indicador: "ISA",
        nombre: _constants.METADATA_INDICADORES.ISA.nombre,
        dimension: _constants.METADATA_INDICADORES.ISA.dimension,
        formula: _constants.METADATA_INDICADORES.ISA.formula,
        numerador: publicadasATiempo,
        denominador: programadas,
        porcentaje,
        porcentajeTexto,
        enCurso,
        sinDatos,
        desglose
    };
    if (sinDatos) {
        resultado.mensajeSinDatos = _constants.MENSAJES_INDICADORES.SIN_DATOS;
    }
    return resultado;
}
function estructurarIgm(conteo, enCurso) {
    const planificados = Number(conteo.planificados ?? 0);
    const publicadosATiempo = Number(conteo.publicadosATiempo ?? 0);
    const publicadosFueraDePlazo = Number(conteo.publicadosFueraDePlazo ?? 0);
    const pendientes = Number(conteo.pendientes ?? 0);
    const extras = Number(conteo.extras ?? 0);
    const sinDatos = planificados === 0;
    const porcentaje = sinDatos ? null : calcularRatioPorcentaje(publicadosATiempo, planificados);
    const porcentajeTexto = formatearPorcentaje(porcentaje);
    const desglose = {
        planificados,
        publicadosATiempo,
        publicadosFueraDePlazo,
        pendientes,
        extras
    };
    const resultado = {
        indicador: "IGM",
        nombre: _constants.METADATA_INDICADORES.IGM.nombre,
        dimension: _constants.METADATA_INDICADORES.IGM.dimension,
        formula: _constants.METADATA_INDICADORES.IGM.formula,
        numerador: publicadosATiempo,
        denominador: planificados,
        porcentaje,
        porcentajeTexto,
        enCurso,
        sinDatos,
        desglose
    };
    if (sinDatos) {
        resultado.mensajeSinDatos = _constants.MENSAJES_INDICADORES.SIN_DATOS;
    }
    return resultado;
}

//# sourceMappingURL=calculo-indicadores.util.js.map