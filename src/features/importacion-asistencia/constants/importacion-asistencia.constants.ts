/** Variables de sistema de la importación de asistencia del personal (RF-022 V10). */
export const VARIABLES_IMPORTACION = {
  NOMBRE_HOJA: "asistencia.excel_nombre_hoja",
  TOLERANCIA_MIN: "asistencia.excel_tolerancia_tardanza_min",
  ROLES_CERRAR_MES: "asistencia.roles_cerrar_mes",
  TARDANZAS_PARA_DESCUENTO: "asistencia.tardanzas_para_inasistencia",
  AGENTE_HABILITADO: "biometrico.agente_habilitado",
} as const;

export const VALORES_POR_DEFECTO_IMPORTACION = {
  NOMBRE_HOJA: "Attendance Record",
  TOLERANCIA_MIN: 0,
  TARDANZAS_PARA_DESCUENTO: 3,
} as const;

export const MENSAJES_IMPORTACION = {
  ARCHIVO_NO_LEGIBLE:
    "No se pudo leer el archivo. Suba el Excel (.xls o .xlsx) que exporta el reloj.",
  HOJA_NO_ENCONTRADA: (nombre: string, hojas: string[]): string =>
    `No se encontró la hoja «${nombre}». Hojas del archivo: ${hojas.join(", ")}.`,
  SIN_PERIODO: "No se encontró el periodo («Made Date:») en la hoja.",
  SIN_ENCABEZADO: "No se encontró el encabezado «Employee ID» con los días del mes.",
  PERIODO_NO_ES_UN_MES: "El archivo debe corresponder a un solo mes.",
  PERIODO_DISTINTO: (esperado: string, archivo: string): string =>
    `El periodo del archivo (${archivo}) no coincide con el mes elegido (${esperado}).`,
} as const;

export const MENSAJES_IMPORTACION_FLUJO = {
  MES_INVALIDO: "Elija un mes válido (AAAA-MM).",
  SIN_ARCHIVO: "Suba el archivo Excel del reloj.",
  ARCHIVO_INVALIDO: "Suba un Excel (.xls o .xlsx) de menos de 10 MB.",
  MES_CERRADO: "La asistencia de este mes ya está cerrada. No se puede importar ni cambiar.",
  NO_EXISTE: "La importación no existe.",
  SOLO_BORRADOR:
    "Esta importación ya se confirmó. Solo se pueden corregir las importaciones en borrador.",
  YA_CONFIRMADA: (codigo: string): string =>
    `Ya hay una importación confirmada de este mes (${codigo}). Confirme el reemplazo para continuar.`,
  SIN_VINCULAR: (cantidad: number): string =>
    `Hay ${cantidad} empleado(s) con marcas sin vincular a una persona. Vincúlelos o ignórelos antes de confirmar.`,
  EMPLEADO_NO_EXISTE: "El código no está en el archivo.",
  FECHA_FUERA_DEL_PERIODO: "La fecha no está dentro del periodo del archivo.",
  HORA_INVALIDA: "Cada hora debe tener el formato HH:mm.",
  PERSONA_NO_ENCONTRADA: "La persona no existe.",
  NO_PUEDE_CERRAR: "Su rol no puede cerrar la asistencia del mes.",
  SOLO_CONFIRMADA_SE_CIERRA: "Solo se cierra una importación confirmada.",
  CONFIRMADA: (codigo: string, marcaciones: number): string =>
    `Importación ${codigo} confirmada: ${marcaciones} marcaciones registradas.`,
  CERRADA: (codigo: string): string => `Asistencia cerrada con la importación ${codigo}.`,
} as const;

export const IMPORTACION_ARCHIVO_MAX_BYTES = 10 * 1024 * 1024;
export const CARPETA_IMPORTACIONES_ASISTENCIA = "asistencia-excel";
export const ESTADOS_IMPORTACION = ["borrador", "confirmada", "cerrada", "reemplazada"] as const;
export type EstadoImportacion = (typeof ESTADOS_IMPORTACION)[number];
