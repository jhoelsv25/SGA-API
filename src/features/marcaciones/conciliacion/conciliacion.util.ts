/** RF-022 V6: contraste de las tres formas de marcar de una persona en un día. */
export const OBSERVACIONES_CONCILIACION = {
  RELOJ_PENDIENTE: "Hay marcas del reloj sin convertir en asistencia.",
  RELOJ_SIN_ASISTENCIA: "Marcó en el reloj, pero no tiene entrada registrada.",
  CLASE_SIN_ASISTENCIA: "Firmó clases, pero no tiene entrada registrada.",
  SIN_SALIDA: "Tiene entrada, pero no salida.",
  ASISTIO_SIN_FIRMAR: "Registró asistencia y tiene clases sin ninguna firma.",
} as const;

export interface DatosAContrastar {
  esDiaPasado: boolean;
  tieneEntrada: boolean;
  tieneSalida: boolean;
  estadosReloj: readonly string[];
  sesiones: readonly { estado: string; horaIngreso: string | null }[];
}

export function observacionesDelDia(datos: DatosAContrastar): string[] {
  const { tieneEntrada, tieneSalida, estadosReloj, sesiones } = datos;
  const resultado: string[] = [];
  if (estadosReloj.includes("pendiente")) {
    resultado.push(OBSERVACIONES_CONCILIACION.RELOJ_PENDIENTE);
  }
  if (!tieneEntrada) {
    if (estadosReloj.length > 0) {
      resultado.push(OBSERVACIONES_CONCILIACION.RELOJ_SIN_ASISTENCIA);
    }
    if (sesiones.some((s) => s.horaIngreso !== null)) {
      resultado.push(OBSERVACIONES_CONCILIACION.CLASE_SIN_ASISTENCIA);
    }
    return resultado;
  }
  // Hoy la salida y las firmas que faltan todavía pueden llegar.
  if (datos.esDiaPasado && !tieneSalida) resultado.push(OBSERVACIONES_CONCILIACION.SIN_SALIDA);
  if (sesiones.some((s) => s.estado === "no_cumplida")) {
    resultado.push(OBSERVACIONES_CONCILIACION.ASISTIO_SIN_FIRMAR);
  }
  return resultado;
}
