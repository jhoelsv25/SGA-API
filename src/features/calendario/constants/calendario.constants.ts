/** Los valores están en la tabla del sistema `tipo_evento` (RF-026). */
export type TipoEvento = string;

// RF-005: registrar eventos exige que el rol tenga el menú del calendario (Roles-Menú, RF-002 V3)
export { MENU_CALENDARIO } from "../../../common/constants/menu-rutas.constants";

export const ZONA_HORARIA_COLEGIO = "America/Lima";

export const MENSAJES = {
  fechasInvertidas: "La fecha de fin debe ser posterior a la fecha de inicio.",
  sesionesPendientes:
    "Las sesiones sin firma de esas fechas quedan fuera del cómputo. Se conserva el historial de las sesiones firmadas.",
  eventoNoEncontrado: "Evento de calendario no encontrado.",
  fechaInvalida: "Indique una fecha válida (AAAA-MM-DD).",
  mesInvalido: "Indique un mes entre 1 y 12.",
  anioNoDisponible: "Un año planificado aún no inicia. No se puede consultar.",
} as const;
