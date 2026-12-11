export const MENU_AUTORIZACIONES_BIMESTRE = "/admin/autorizaciones-bimestre";

/** Solo el Director autoriza modificar un bimestre cerrado. */
export const ROL_AUTORIZA_BIMESTRE = "Director";

export const MENSAJES_CIERRE = {
  BIMESTRE_CERRADO:
    "El bimestre está cerrado. Para modificar sus datos se necesita la autorización del Director.",
  PERIODO_NO_ENCONTRADO: "Bimestre no encontrado.",
  SOLO_CERRADO: "Solo se autoriza un bimestre cerrado.",
  ANIO_CERRADO:
    "El año escolar está cerrado. El Administrador debe reabrirlo antes de autorizar cambios en un bimestre.",
  PLAZO_PASADO: "La fecha límite no puede ser anterior a hoy.",
  YA_AUTORIZADO: "Ese bimestre ya tiene una autorización vigente.",
  AUTORIZACION_NO_VIGENTE: "La autorización no existe o ya no está vigente.",
  AUTORIZADO: "Bimestre abierto para correcciones hasta la fecha indicada.",
  REVOCADO: "Autorización retirada: el bimestre vuelve a estar cerrado.",
} as const;
