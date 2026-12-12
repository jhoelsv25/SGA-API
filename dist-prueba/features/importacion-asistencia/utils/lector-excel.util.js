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
    get ErrorLecturaExcel () {
        return ErrorLecturaExcel;
    },
    get leerAsistenciaExcel () {
        return leerAsistenciaExcel;
    }
});
const _xlsx = require("xlsx");
const _importacionasistenciaconstants = require("../constants/importacion-asistencia.constants");
let ErrorLecturaExcel = class ErrorLecturaExcel extends Error {
};
const HORA = /^(\d{1,2}):(\d{2})$/;
const texto = (valor)=>typeof valor === "string" || typeof valor === "number" ? String(valor).trim() : "";
function dosCifras(n) {
    return String(n).padStart(2, "0");
}
function leerPeriodo(filas) {
    for (const fila of filas.slice(0, 15)){
        const encontrado = /Made\s*Date\s*:\s*(\d{4})\/(\d{2})\/(\d{2})\s*-\s*(\d{4})\/(\d{2})\/(\d{2})/i.exec(texto(fila[0]));
        if (encontrado) {
            const [, a1, m1, d1, a2, m2, d2] = encontrado;
            return {
                desde: `${a1}-${m1}-${d1}`,
                hasta: `${a2}-${m2}-${d2}`
            };
        }
    }
    throw new ErrorLecturaExcel(_importacionasistenciaconstants.MENSAJES_IMPORTACION.SIN_PERIODO);
}
function leerAsistenciaExcel(archivo, nombreHoja) {
    let libro;
    try {
        libro = (0, _xlsx.read)(archivo, {
            type: "buffer"
        });
    } catch  {
        throw new ErrorLecturaExcel(_importacionasistenciaconstants.MENSAJES_IMPORTACION.ARCHIVO_NO_LEGIBLE);
    }
    const buscada = nombreHoja.trim().toLowerCase();
    const hoja = libro.SheetNames.find((n)=>n.trim().toLowerCase() === buscada);
    if (!hoja) {
        throw new ErrorLecturaExcel(_importacionasistenciaconstants.MENSAJES_IMPORTACION.HOJA_NO_ENCONTRADA(nombreHoja, libro.SheetNames));
    }
    const filas = _xlsx.utils.sheet_to_json(libro.Sheets[hoja], {
        header: 1,
        defval: "",
        raw: false
    });
    const periodo = leerPeriodo(filas);
    if (periodo.desde.slice(0, 7) !== periodo.hasta.slice(0, 7)) {
        throw new ErrorLecturaExcel(_importacionasistenciaconstants.MENSAJES_IMPORTACION.PERIODO_NO_ES_UN_MES);
    }
    const anioMes = periodo.desde.slice(0, 7);
    const indiceEncabezado = filas.findIndex((f)=>/^employee\s*id$/i.test(texto(f[0])));
    if (indiceEncabezado < 0) throw new ErrorLecturaExcel(_importacionasistenciaconstants.MENSAJES_IMPORTACION.SIN_ENCABEZADO);
    const columnaDeDia = new Map();
    filas[indiceEncabezado].forEach((celda, columna)=>{
        const dia = Number(texto(celda));
        if (columna >= 3 && Number.isInteger(dia) && dia >= 1 && dia <= 31) columnaDeDia.set(columna, dia);
    });
    if (columnaDeDia.size === 0) throw new ErrorLecturaExcel(_importacionasistenciaconstants.MENSAJES_IMPORTACION.SIN_ENCABEZADO);
    const advertencias = [];
    const empleados = [];
    for (const fila of filas.slice(indiceEncabezado + 1)){
        const codigo = texto(fila[0]);
        if (!codigo) continue;
        const marcas = {};
        for (const [columna, dia] of columnaDeDia){
            const celda = texto(fila[columna]);
            if (!celda) continue;
            const horas = [];
            for (const pieza of celda.split(/\s+/)){
                const hora = HORA.exec(pieza);
                if (hora) horas.push(`${dosCifras(Number(hora[1]))}:${hora[2]}`);
                else advertencias.push(`Empleado ${codigo}, día ${dia}: «${pieza}» no es una hora y se ignoró.`);
            }
            if (horas.length > 0) marcas[`${anioMes}-${dosCifras(dia)}`] = horas;
        }
        empleados.push({
            codigo,
            nombre: texto(fila[1]),
            departamento: texto(fila[2]),
            marcas
        });
    }
    return {
        hoja,
        periodoDesde: periodo.desde,
        periodoHasta: periodo.hasta,
        empleados,
        advertencias
    };
}

//# sourceMappingURL=lector-excel.util.js.map