export const MENU_PENDIENTES_PROYECTO = "/admin/pendientes-proyecto";

export const ESTADOS_PENDIENTE = ["pendiente", "en_curso", "resuelto", "descartado"] as const;
export type EstadoPendiente = (typeof ESTADOS_PENDIENTE)[number];

export const MENSAJES_PENDIENTES = {
  NO_ENCONTRADO: "No se encontró el pendiente.",
  CODIGO_REPETIDO: "Ya existe un pendiente con ese código.",
  RESPUESTA_REQUERIDA: "Escribe la respuesta o el motivo antes de cerrar el pendiente.",
} as const;
