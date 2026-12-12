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
    get generarExcelInformeMensual () {
        return generarExcelInformeMensual;
    },
    get generarExcelPendientes () {
        return generarExcelPendientes;
    }
});
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const COLUMNAS_INFORME = [
    {
        header: "Docente",
        key: "docenteNombre",
        ancho: 34,
        requerido: true
    },
    {
        header: "DNI",
        key: "docenteDni",
        ancho: 14
    },
    {
        header: "Nivel",
        key: "nivel",
        ancho: 14
    },
    {
        header: "Jornada (horas)",
        key: "jornadaHoras",
        ancho: 14,
        tipo: "numero"
    },
    {
        header: "Horas programadas",
        key: "horasProgramadas",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Horas efectivas dictadas",
        key: "horasDictadas",
        ancho: 18,
        tipo: "numero"
    },
    {
        header: "Inasistencias justificadas (J)",
        key: "justificadas",
        ancho: 18,
        tipo: "numero"
    },
    {
        header: "Inasistencias injustificadas (I)",
        key: "injustificadas",
        ancho: 18,
        tipo: "numero"
    },
    {
        header: "Tardanzas",
        key: "tardanzas",
        ancho: 12,
        tipo: "numero"
    },
    {
        header: "Minutos perdidos por firma",
        key: "minutosPerdidosFirma",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Minutos fuera del aula",
        key: "minutosFueraAula",
        ancho: 16,
        tipo: "numero"
    }
];
const COLUMNAS_PENDIENTES = [
    {
        header: "Tipo",
        key: "tipoEtiqueta",
        ancho: 32,
        requerido: true
    },
    {
        header: "Docente",
        key: "docenteNombre",
        ancho: 34
    },
    {
        header: "Bimestre",
        key: "periodoNombre",
        ancho: 18
    },
    {
        header: "Fecha de origen",
        key: "fechaOrigen",
        ancho: 16
    },
    {
        header: "Días de atraso",
        key: "diasAtraso",
        ancho: 14,
        tipo: "numero"
    }
];
async function generarExcelInformeMensual(filas, contexto) {
    return await (0, _reporteexcelbuilder.generarReporteExcel)({
        titulo: `Informe mensual de horas efectivas ${contexto.mes}`,
        modulo: "informe-horas-efectivas",
        columnas: COLUMNAS_INFORME,
        filas: filas,
        filtros: {
            Mes: contexto.mes,
            Nivel: "Sin definir"
        },
        institucion: contexto.institucion,
        generadoPor: contexto.generadoPor
    });
}
async function generarExcelPendientes(items, contexto) {
    return await (0, _reporteexcelbuilder.generarReporteExcel)({
        titulo: "Pendientes de seguimiento docente",
        modulo: "pendientes-seguimiento",
        columnas: COLUMNAS_PENDIENTES,
        filas: items,
        filtros: contexto.filtros,
        institucion: contexto.institucion,
        generadoPor: contexto.generadoPor
    });
}

//# sourceMappingURL=excel-seguimiento.util.js.map