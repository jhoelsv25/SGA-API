/**
 * Tipos e identificadores de los indicadores de la tesis (RF-020).
 */
export type Indicador = "CSP" | "ISA" | "IGM";

export const INDICADORES = ["CSP", "ISA", "IGM"] as const;
export const INDICADORES_LISTA: readonly Indicador[] = ["CSP", "ISA", "IGM"] as const;

export interface MetadataIndicador {
  readonly codigo: Indicador;
  readonly nombre: string;
  readonly dimension: string;
  readonly fuente: string;
  readonly formula: string;
}

export const METADATA_INDICADORES: Record<Indicador, MetadataIndicador> = {
  CSP: {
    codigo: "CSP",
    nombre: "Cumplimiento de sesiones planificadas",
    dimension: "Prácticas pedagógicas",
    fuente: "Sesiones de clase (RF-011)",
    formula: "(cumplidas + parciales) ÷ (planificadas − justificadas) × 100",
  },
  ISA: {
    codigo: "ISA",
    nombre: "Informes de seguimiento académico",
    dimension: "Seguimiento académico",
    fuente: "Libretas (RF-014)",
    formula: "libretas publicadas a tiempo ÷ libretas programadas × 100",
  },
  IGM: {
    codigo: "IGM",
    nombre: "Gestión de materiales",
    dimension: "Aula virtual",
    fuente: "Materiales (RF-015)",
    formula: "materiales planificados publicados a tiempo ÷ materiales planificados × 100",
  },
} as const;

export const DIMENSIONES_INDICADORES: Record<Indicador, string> = {
  CSP: "Prácticas pedagógicas",
  ISA: "Seguimiento académico",
  IGM: "Aula virtual",
};

export const DIMENSIONES_INDICADOR = DIMENSIONES_INDICADORES;

export const NOMBRES_INDICADORES: Record<Indicador, string> = {
  CSP: "Cumplimiento de sesiones planificadas",
  ISA: "Informes de seguimiento académico",
  IGM: "Gestión de materiales",
};

export const FORMULAS_INDICADORES: Record<Indicador, string> = {
  CSP: "(cumplidas + parciales) ÷ (planificadas − justificadas) × 100",
  ISA: "libretas publicadas a tiempo ÷ libretas programadas × 100",
  IGM: "materiales planificados publicados a tiempo ÷ materiales planificados × 100",
};

export const FUENTES_INDICADORES: Record<Indicador, string> = {
  CSP: "Sesiones de clase (RF-011)",
  ISA: "Libretas (RF-014)",
  IGM: "Materiales (RF-015)",
};

export const FUENTES_INDICADOR = FUENTES_INDICADORES;

/**
 * Mensajes oficiales del requerimiento RF-020 según contrato.
 */
export const MENSAJES_INDICADORES = {
  PRETEST_REGISTRADO: (indicador: string, porcentaje: number | string): string =>
    `Pretest de ${indicador} registrado: ${Number(porcentaje).toFixed(2)} %.`,
  PRETEST_SIN_FUENTE: "Indique la fuente del pretest (de dónde se obtuvo el dato).",
  NUMERADOR_MAYOR: "El numerador no puede ser mayor que el denominador.",
  DENOMINADOR_CERO: "El denominador debe ser mayor a 0.",
  NUMERADOR_NEGATIVO: "El numerador no puede ser negativo.",
  FECHAS_INCOHERENTES: "La fecha de fin no puede ser anterior a la fecha de inicio.",
  MEDICION_CERRADA: (
    nombrePeriodo: string,
    csp: number | string,
    isa: number | string,
    igm: number | string,
  ): string =>
    `Medición del ${nombrePeriodo} cerrada: CSP ${Number(csp).toFixed(2)} %, ISA ${Number(isa).toFixed(2)} %, IGM ${Number(igm).toFixed(2)} %.`,
  BIMESTRE_ABIERTO: "Solo se puede cerrar la medición de un bimestre cerrado.",
  MEDICION_YA_CERRADA:
    "Este bimestre ya tiene una medición cerrada. Genere una nueva versión indicando el motivo.",
  NUEVA_VERSION_SIN_MOTIVO: "Indique el motivo de la nueva versión.",
  SIN_DATOS: "No hay datos para el periodo y los filtros elegidos.",
  SIN_PRETEST: "Registre el pretest para ver la comparación.",
  PDF_SIN_BIMESTRE: "Seleccione un bimestre para generar el informe en PDF.",
  ROL_NO_AUTORIZADO:
    "Su rol no tiene autorización para registrar o modificar mediciones ni pretests.",
  DOCENTE_ACCESO_AJENO: "No tiene acceso a los indicadores de otro docente.",
  PERIODO_NO_ENCONTRADO: "Período académico no encontrado.",
  MEDICION_NO_ENCONTRADA: "Medición de bimestre no encontrada.",
  PRETEST_NO_ENCONTRADO: "Pretest no encontrado.",
} as const;

/**
 * Indicadores de apoyo del seguimiento docente (RF-020 V2). NO son indicadores de la tesis:
 * no se congelan, no entran al pretest/postest ni a la comparación, y no tienen meta ni semáforo.
 */
export const INDICADORES_APOYO = [
  "jornadasEfectivas",
  "minutosPerdidos",
  "promedioMinutosPerdidos",
  "puntualidad",
  "minutosFueraAula",
  "tiempoResolucion",
] as const;
export type IndicadorApoyo = (typeof INDICADORES_APOYO)[number];

export const MENSAJES_APOYO = {
  SECCION: "Indicadores de apoyo: informativos, no forman parte de los indicadores de la tesis.",
  EN_CURSO: "En curso: el día de hoy aún no se cierra.",
  SIN_DATOS: "Sin datos",
} as const;

/** Variable de RF-011 V3 que define cuándo una justificación está vencida (días hábiles). */
export const VARIABLE_JUSTIFICACION_AVISO_DIAS = "sesion.justificacion_aviso_dias";
/** Valor por defecto de RF-004 V3 si la variable aún no está cargada en la base. */
export const AVISO_DIAS_POR_DEFECTO = 3;
