export const ESTADOS_ANIO = ["planificado", "en_curso", "cerrado", "reabierto"] as const;
export type EstadoAnio = (typeof ESTADOS_ANIO)[number];

export const ESTADOS_BIMESTRE = ["planificado", "en_curso", "cerrado"] as const;
export type EstadoBimestre = (typeof ESTADOS_BIMESTRE)[number];

export const TIPOS_PERIODO = ["bimestre", "trimestre"] as const;
export type TipoPeriodo = (typeof TIPOS_PERIODO)[number];

export function cantidadPeriodos(tipo: TipoPeriodo = "bimestre"): number {
  return tipo === "trimestre" ? 3 : 4;
}

export const NOMBRES_BIMESTRE = ["I", "II", "III", "IV"] as const;

export const ZONA_HORARIA_COLEGIO = "America/Lima";

export const JOB_AVISO_FIN_BIMESTRE = "aviso-fin-bimestre";
export const CRON_AVISO_FIN_BIMESTRE = "0 8 * * *"; // Todos los días a las 08:00 a. m. hora Lima

/** Días antes del fin del año en que se avisa si aún no existe el año siguiente (por confirmar con el colegio). */
export const DIAS_AVISO_ANIO_SIGUIENTE = [30, 15, 7, 1];

export const MENSAJES = {
  anioRepetido: (anio: number) => `Ya existe el año escolar ${anio}.`,
  fechasInvertidas: "La fecha de fin debe ser posterior a la fecha de inicio.",
  bimestreFuera: "Las fechas del periodo deben estar dentro del año escolar.",
  bimestresSuperpuestos: "El periodo no puede empezar antes de que termine el anterior.",
  bimestresIncompletos: "Complete las fechas de todos los periodos según la organización del año.",
  otroAnioEnCurso: "Ya hay un año escolar en curso. Ciérrelo antes de iniciar otro.",
  bimestreFueraDeOrden: "Debe cerrar el periodo anterior antes de iniciar este.",
  anioConBimestresAbiertos: "No se puede cerrar el año: hay periodos sin cerrar.",
  reaperturaIncompleta: "Indique el motivo y la fecha límite de la reapertura.",
} as const;
