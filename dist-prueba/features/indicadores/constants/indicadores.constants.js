/**
 * Tipos e identificadores de los indicadores de la tesis (RF-020).
 */ "use strict";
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
    get AVISO_DIAS_POR_DEFECTO () {
        return AVISO_DIAS_POR_DEFECTO;
    },
    get DIMENSIONES_INDICADOR () {
        return DIMENSIONES_INDICADOR;
    },
    get DIMENSIONES_INDICADORES () {
        return DIMENSIONES_INDICADORES;
    },
    get FORMULAS_INDICADORES () {
        return FORMULAS_INDICADORES;
    },
    get FUENTES_INDICADOR () {
        return FUENTES_INDICADOR;
    },
    get FUENTES_INDICADORES () {
        return FUENTES_INDICADORES;
    },
    get INDICADORES () {
        return INDICADORES;
    },
    get INDICADORES_APOYO () {
        return INDICADORES_APOYO;
    },
    get INDICADORES_LISTA () {
        return INDICADORES_LISTA;
    },
    get MENSAJES_APOYO () {
        return MENSAJES_APOYO;
    },
    get MENSAJES_INDICADORES () {
        return MENSAJES_INDICADORES;
    },
    get METADATA_INDICADORES () {
        return METADATA_INDICADORES;
    },
    get NOMBRES_INDICADORES () {
        return NOMBRES_INDICADORES;
    },
    get VARIABLE_JUSTIFICACION_AVISO_DIAS () {
        return VARIABLE_JUSTIFICACION_AVISO_DIAS;
    }
});
const INDICADORES = [
    "CSP",
    "ISA",
    "IGM"
];
const INDICADORES_LISTA = [
    "CSP",
    "ISA",
    "IGM"
];
const METADATA_INDICADORES = {
    CSP: {
        codigo: "CSP",
        nombre: "Cumplimiento de sesiones planificadas",
        dimension: "Prácticas pedagógicas",
        fuente: "Sesiones de clase (RF-011)",
        formula: "(cumplidas + parciales) ÷ (planificadas − justificadas) × 100"
    },
    ISA: {
        codigo: "ISA",
        nombre: "Informes de seguimiento académico",
        dimension: "Seguimiento académico",
        fuente: "Libretas (RF-014)",
        formula: "libretas publicadas a tiempo ÷ libretas programadas × 100"
    },
    IGM: {
        codigo: "IGM",
        nombre: "Gestión de materiales",
        dimension: "Aula virtual",
        fuente: "Materiales (RF-015)",
        formula: "materiales planificados publicados a tiempo ÷ materiales planificados × 100"
    }
};
const DIMENSIONES_INDICADORES = {
    CSP: "Prácticas pedagógicas",
    ISA: "Seguimiento académico",
    IGM: "Aula virtual"
};
const DIMENSIONES_INDICADOR = DIMENSIONES_INDICADORES;
const NOMBRES_INDICADORES = {
    CSP: "Cumplimiento de sesiones planificadas",
    ISA: "Informes de seguimiento académico",
    IGM: "Gestión de materiales"
};
const FORMULAS_INDICADORES = {
    CSP: "(cumplidas + parciales) ÷ (planificadas − justificadas) × 100",
    ISA: "libretas publicadas a tiempo ÷ libretas programadas × 100",
    IGM: "materiales planificados publicados a tiempo ÷ materiales planificados × 100"
};
const FUENTES_INDICADORES = {
    CSP: "Sesiones de clase (RF-011)",
    ISA: "Libretas (RF-014)",
    IGM: "Materiales (RF-015)"
};
const FUENTES_INDICADOR = FUENTES_INDICADORES;
const MENSAJES_INDICADORES = {
    PRETEST_REGISTRADO: (indicador, porcentaje)=>`Pretest de ${indicador} registrado: ${Number(porcentaje).toFixed(2)} %.`,
    PRETEST_SIN_FUENTE: "Indique la fuente del pretest (de dónde se obtuvo el dato).",
    NUMERADOR_MAYOR: "El numerador no puede ser mayor que el denominador.",
    DENOMINADOR_CERO: "El denominador debe ser mayor a 0.",
    NUMERADOR_NEGATIVO: "El numerador no puede ser negativo.",
    FECHAS_INCOHERENTES: "La fecha de fin no puede ser anterior a la fecha de inicio.",
    MEDICION_CERRADA: (nombrePeriodo, csp, isa, igm)=>`Medición del ${nombrePeriodo} cerrada: CSP ${Number(csp).toFixed(2)} %, ISA ${Number(isa).toFixed(2)} %, IGM ${Number(igm).toFixed(2)} %.`,
    BIMESTRE_ABIERTO: "Solo se puede cerrar la medición de un bimestre cerrado.",
    MEDICION_YA_CERRADA: "Este bimestre ya tiene una medición cerrada. Genere una nueva versión indicando el motivo.",
    NUEVA_VERSION_SIN_MOTIVO: "Indique el motivo de la nueva versión.",
    SIN_DATOS: "No hay datos para el periodo y los filtros elegidos.",
    SIN_PRETEST: "Registre el pretest para ver la comparación.",
    PDF_SIN_BIMESTRE: "Seleccione un bimestre para generar el informe en PDF.",
    ROL_NO_AUTORIZADO: "Su rol no tiene autorización para registrar o modificar mediciones ni pretests.",
    DOCENTE_ACCESO_AJENO: "No tiene acceso a los indicadores de otro docente.",
    PERIODO_NO_ENCONTRADO: "Período académico no encontrado.",
    MEDICION_NO_ENCONTRADA: "Medición de bimestre no encontrada.",
    PRETEST_NO_ENCONTRADO: "Pretest no encontrado."
};
const INDICADORES_APOYO = [
    "jornadasEfectivas",
    "minutosPerdidos",
    "promedioMinutosPerdidos",
    "puntualidad",
    "minutosFueraAula",
    "tiempoResolucion"
];
const MENSAJES_APOYO = {
    SECCION: "Indicadores de apoyo: informativos, no forman parte de los indicadores de la tesis.",
    EN_CURSO: "En curso: el día de hoy aún no se cierra.",
    SIN_DATOS: "Sin datos"
};
const VARIABLE_JUSTIFICACION_AVISO_DIAS = "sesion.justificacion_aviso_dias";
const AVISO_DIAS_POR_DEFECTO = 3;

//# sourceMappingURL=indicadores.constants.js.map