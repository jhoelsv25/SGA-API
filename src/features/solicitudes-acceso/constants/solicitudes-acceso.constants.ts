export const TIPOS_SOLICITUD_ACCESO = [
  "restablecer_contrasena",
  "desbloqueo_pin",
  "nuevo_carne",
  "codigo_biometrico",
] as const;

export type TipoSolicitudAcceso = (typeof TIPOS_SOLICITUD_ACCESO)[number];

export const ESTADOS_SOLICITUD_ACCESO = ["pendiente", "atendida", "rechazada"] as const;

export type EstadoSolicitudAcceso = (typeof ESTADOS_SOLICITUD_ACCESO)[number];

export const ROLES_APROBADORES_ACCESO = ["Administrador", "Soporte TI"] as const;

export const ETIQUETA_TIPO_SOLICITUD_ACCESO: Record<TipoSolicitudAcceso, string> = {
  restablecer_contrasena: "Restablecer contraseña",
  desbloqueo_pin: "Desbloqueo de PIN",
  nuevo_carne: "Reemisión de carné",
  codigo_biometrico: "Código biométrico",
};
