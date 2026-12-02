/** Estado de un equipo de acceso (columna `equipos_acceso.estado`): mismo valor que usa SGA-NET. */
export const ESTADO_EQUIPO_ACCESO = {
  PENDIENTE: 1,
  AUTORIZADO: 2,
  RECHAZADO: 3,
  REVOCADO: 4,
} as const;
export type EstadoEquipoAcceso = (typeof ESTADO_EQUIPO_ACCESO)[keyof typeof ESTADO_EQUIPO_ACCESO];

export const ESTADOS_EQUIPO_ACCESO: EstadoEquipoAcceso[] = Object.values(ESTADO_EQUIPO_ACCESO);

/** Plataforma con la que se registran los equipos del programa del reloj (SGA-NET-BIOMETRICO). */
export const PLATAFORMA_AGENTE_BIOMETRICO = 4;

/** Nombre del estado que ve el programa del reloj. */
export type NombreEstadoAgente = "pendiente" | "aprobado" | "rechazado" | "revocado";
export const NOMBRE_ESTADO_AGENTE: Record<EstadoEquipoAcceso, NombreEstadoAgente> = {
  [ESTADO_EQUIPO_ACCESO.PENDIENTE]: "pendiente",
  [ESTADO_EQUIPO_ACCESO.AUTORIZADO]: "aprobado",
  [ESTADO_EQUIPO_ACCESO.RECHAZADO]: "rechazado",
  [ESTADO_EQUIPO_ACCESO.REVOCADO]: "revocado",
};
