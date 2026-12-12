"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "generarExcelLibroNotas", {
    enumerable: true,
    get: function() {
        return generarExcelLibroNotas;
    }
});
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
async function generarExcelLibroNotas(datos, contexto) {
    const columnas = [
        {
            header: "N.°",
            key: "numero",
            ancho: 8,
            tipo: "numero"
        },
        {
            header: "Código",
            key: "codigo",
            ancho: 16
        },
        {
            header: "Estudiante",
            key: "estudiante",
            ancho: 34,
            requerido: true
        },
        ...datos.tareas.map((t)=>({
                header: `${t.titulo} (${t.tipo})`,
                key: `tarea_${t.id}`,
                ancho: 16,
                tipo: "numero"
            })),
        {
            header: "Nota final (0-20)",
            key: "notaFinal",
            ancho: 16,
            tipo: "numero",
            requerido: true
        },
        {
            header: "Literal",
            key: "notaLiteral",
            ancho: 10,
            requerido: true
        }
    ];
    const filas = datos.estudiantes.map((est, i)=>{
        const fila = {
            numero: i + 1,
            codigo: est.codigo,
            estudiante: est.nombreCompleto,
            notaFinal: Number(est.notaFinal.toFixed(2)),
            notaLiteral: est.notaLiteral
        };
        for (const t of datos.tareas){
            const nota = est.notasPorTarea[t.id];
            fila[`tarea_${t.id}`] = nota === null || nota === undefined ? null : Number(nota.toFixed(2));
        }
        return fila;
    });
    return (0, _reporteexcelbuilder.generarReporteExcel)({
        titulo: `Libro de notas — ${datos.cursoNombre} (${datos.seccionNombre})`,
        modulo: "libro-notas",
        columnas,
        filas,
        filtros: {
            Curso: datos.cursoNombre,
            Sección: datos.seccionNombre,
            Periodo: datos.periodoNombre
        },
        ...contexto
    });
}

//# sourceMappingURL=excel-libro-notas.util.js.map