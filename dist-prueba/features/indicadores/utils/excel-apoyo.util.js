"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "generarExcelApoyo", {
    enumerable: true,
    get: function() {
        return generarExcelApoyo;
    }
});
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _constants = require("../constants");
const _indicadoresapoyoutil = require("./indicadores-apoyo.util");
const col = (header, key, ancho, tipo)=>({
        header,
        key,
        ancho,
        tipo
    });
const sd = (valor)=>valor ?? _constants.MENSAJES_APOYO.SIN_DATOS;
async function generarExcelApoyo(p) {
    const resumen = p.resumenPorDocente.map(({ docenteNombre, resumen: r })=>({
            docente: docenteNombre,
            jornadas: sd(r.jornadasEfectivas.valor),
            programados: r.jornadasEfectivas.minutosProgramados,
            efectivos: r.jornadasEfectivas.minutosEfectivos,
            perdidos: sd(r.minutosPerdidos.total),
            promedio: sd(r.minutosPerdidos.promedioPorSesion),
            puntualidad: sd(r.puntualidad.valor),
            fuera: sd(r.minutosFueraAula.minutos),
            supervisiones: r.minutosFueraAula.supervisiones,
            resolucion: sd(r.tiempoResolucion.promedioDias),
            vencidas: r.tiempoResolucion.vencidas
        }));
    const detalleSesiones = p.sesiones.filter((s)=>(0, _indicadoresapoyoutil.dentroDelRango)(s.fecha, p.ctx)).map((s)=>{
        const ejecutada = s.estado === "cumplida" || s.estado === "parcial";
        return {
            fecha: s.fecha,
            docente: s.docenteNombre,
            curso: s.cursoNombre,
            seccion: s.seccionNombre,
            estado: s.estado,
            programados: s.estado === "justificada" ? 0 : s.minutosBloque,
            efectivos: ejecutada ? Math.max(0, s.minutosBloque - s.minutosPerdidos) : 0,
            perdidos: ejecutada ? s.minutosPerdidos : 0,
            puntual: ejecutada ? s.minutosRetraso === 0 ? "Sí" : "No" : "—"
        };
    });
    return (0, _reporteexcelbuilder.generarReporteExcel)({
        titulo: "Indicadores de apoyo del seguimiento docente",
        modulo: "indicadores-apoyo",
        columnas: [
            col("Docente", "docente", 32),
            col("Jornadas efectivas (%)", "jornadas", 18),
            col("Minutos programados", "programados", 18, "numero"),
            col("Minutos efectivos", "efectivos", 18, "numero"),
            col("Minutos perdidos", "perdidos", 16),
            col("Promedio por sesión", "promedio", 18),
            col("Puntualidad (%)", "puntualidad", 16),
            col("Minutos fuera del aula", "fuera", 20),
            col("Supervisiones", "supervisiones", 14, "numero"),
            col("Resolución de justificaciones (días)", "resolucion", 24),
            col("Justificaciones vencidas", "vencidas", 20, "numero")
        ],
        filas: resumen,
        hojasExtra: [
            {
                nombre: "Detalle Sesiones",
                columnas: [
                    col("Fecha", "fecha", 14),
                    col("Docente", "docente", 32),
                    col("Curso", "curso", 26),
                    col("Sección", "seccion", 12),
                    col("Estado", "estado", 16),
                    col("Minutos programados", "programados", 18, "numero"),
                    col("Minutos efectivos", "efectivos", 18, "numero"),
                    col("Minutos perdidos", "perdidos", 16, "numero"),
                    col("Puntual", "puntual", 10)
                ],
                filas: detalleSesiones
            },
            {
                nombre: "Supervisiones",
                columnas: [
                    col("Fecha", "fecha", 14),
                    col("Docente", "docente", 32),
                    col("Curso", "curso", 26),
                    col("Sección", "seccion", 12),
                    col("Motivo", "motivo", 24),
                    col("Minutos", "minutos", 12, "numero")
                ],
                filas: p.ausencias.filter((a)=>(0, _indicadoresapoyoutil.dentroDelRango)(a.fecha, p.ctx)).map((a)=>({
                        fecha: a.fecha,
                        docente: a.docenteNombre,
                        curso: a.cursoNombre,
                        seccion: a.seccionNombre,
                        motivo: a.motivo,
                        minutos: a.minutos
                    }))
            },
            {
                nombre: "Justificaciones",
                columnas: [
                    col("Fecha de la sesión", "fecha", 18),
                    col("Docente", "docente", 32),
                    col("Curso", "curso", 26),
                    col("Sección", "seccion", 12),
                    col("Estado", "estado", 14),
                    col("Solicitada", "solicitada", 20),
                    col("Resuelta", "resuelta", 20)
                ],
                filas: p.justificaciones.map((j)=>({
                        fecha: j.fechaSesion,
                        docente: j.docenteNombre,
                        curso: j.cursoNombre,
                        seccion: j.seccionNombre,
                        estado: j.estado,
                        solicitada: j.solicitadaEn,
                        resuelta: j.revisadaEn ?? "—"
                    }))
            }
        ],
        filtros: {
            Período: p.periodoNombre ?? `${p.ctx.desde} al ${p.ctx.hasta}`
        },
        generadoPor: p.generadoPor,
        institucion: p.institucion.nombre,
        datosInstitucion: {
            "Código modular": p.institucion.codigoModular,
            UGEL: p.institucion.ugel,
            DRE: p.institucion.dre,
            Dirección: p.institucion.direccion
        }
    });
}

//# sourceMappingURL=excel-apoyo.util.js.map