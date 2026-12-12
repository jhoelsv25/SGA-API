"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "generarExcelConsolidados", {
    enumerable: true,
    get: function() {
        return generarExcelConsolidados;
    }
});
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const COLUMNAS = [
    {
        header: "Docente",
        key: "docenteNombre",
        ancho: 32,
        requerido: true
    },
    {
        header: "DNI",
        key: "docenteDni",
        ancho: 14
    },
    {
        header: "Sesiones programadas",
        key: "sesionesProgramadas",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Sesiones cumplidas",
        key: "sesionesCumplidas",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Sesiones parciales",
        key: "sesionesParciales",
        ancho: 14,
        tipo: "numero"
    },
    {
        header: "Sesiones no cumplidas",
        key: "sesionesNoCumplidas",
        ancho: 17,
        tipo: "numero"
    },
    {
        header: "Sesiones justificadas",
        key: "sesionesJustificadas",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Ausencias",
        key: "totalAusencias",
        ancho: 12,
        tipo: "numero"
    },
    {
        header: "Minutos fuera del aula",
        key: "minutosFueraAula",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Minutos perdidos por firma",
        key: "minutosPerdidosFirma",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Total de minutos fuera",
        key: "minutosTotalFuera",
        ancho: 16,
        tipo: "numero"
    },
    {
        header: "Tiempo fuera de clase",
        key: "tiempoTotalFueraTexto",
        ancho: 18
    },
    {
        header: "Horas pedagógicas programadas",
        key: "horasProgramadas",
        ancho: 18,
        tipo: "numero"
    },
    {
        header: "Horas pedagógicas dictadas",
        key: "horasDictadas",
        ancho: 18,
        tipo: "numero"
    },
    {
        header: "Horas pedagógicas perdidas",
        key: "horasPerdidas",
        ancho: 18,
        tipo: "numero"
    },
    {
        header: "Decisión",
        key: "decision",
        ancho: 18
    },
    {
        header: "Observación",
        key: "observacion",
        ancho: 30
    },
    {
        header: "Versión",
        key: "version",
        ancho: 10
    },
    {
        header: "Estado",
        key: "estado",
        ancho: 12
    }
];
async function generarExcelConsolidados(bimestre, consolidados, contexto) {
    return (0, _reporteexcelbuilder.generarReporteExcel)({
        titulo: `Consolidado de docentes — ${bimestre}`,
        modulo: "consolidado-docente",
        columnas: COLUMNAS,
        filas: consolidados.map((item)=>({
                ...Object.fromEntries(COLUMNAS.map((c)=>[
                        c.key,
                        item[c.key]
                    ])),
                decision: item.decision.replace(/_/g, " ").toUpperCase(),
                observacion: item.observacion || null,
                version: `v${item.version}`,
                estado: item.estado.toUpperCase()
            })),
        filtros: {
            Bimestre: bimestre
        },
        ...contexto
    });
}

//# sourceMappingURL=excel-consolidado.util.js.map