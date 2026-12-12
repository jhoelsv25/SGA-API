export const QUEUES = {
  AUDIT: "audit-queue",
  REPORTS: "reports-queue",
  EMAILS: "emails-queue",
  NOTIFICATIONS: "notifications-queue",
  ANIO_ESCOLAR: "anio-escolar-queue",
  IMPORTACION: "importacion-queue",
  SESIONES_CLASE: "sesiones-clase-queue",
  AULA_VIRTUAL: "aula-virtual-queue",
  CONSOLIDADO_DOCENTE: "consolidado-docente-queue",
  OBSERVACIONES_AULA: "observaciones-aula-queue",
  MANTENIMIENTO: "mantenimiento-queue",
} as const;

export type QueueName = (typeof QUEUES)[keyof typeof QUEUES];

/** Retención por defecto para jobs completados en BullMQ (1 hora o máximo 100). */
export const RETENCION_COMPLETADOS_DEFECTO = { age: 3600, count: 100 } as const;

/** Retención por defecto para jobs fallidos en BullMQ (24 horas o máximo 200). */
export const RETENCION_FALLIDOS_DEFECTO = { age: 86400, count: 200 } as const;

/** Retención para jobs cuyo progreso/resultado consulta el cliente por jobId (2 horas o máximo 100). */
export const RETENCION_JOBS_CONSULTABLES = { age: 7200, count: 100 } as const;

/** Cron diario de limpieza de colas BullMQ: todos los días a las 03:00 a. m. hora Lima. */
export const CRON_LIMPIEZA_COLAS = "0 3 * * *";
export const ZONA_HORARIA_LIMPIEZA = "America/Lima";
export const JOB_LIMPIAR_COLAS = "limpiar-colas-redis";

/** Limpieza de notificaciones los domingos a las 04:00 a. m. en Lima. */
export const CRON_LIMPIEZA_NOTIFICACIONES = "0 4 * * 0";
export const JOB_LIMPIAR_NOTIFICACIONES = "limpiar-notificaciones-antiguas";

/** Ventana de gracia para barrido de jobs completados (24 horas) y fallidos (7 días). */
export const GRACIA_LIMPIEZA_COMPLETADOS_MS = 24 * 60 * 60 * 1000;
export const GRACIA_LIMPIEZA_FALLIDOS_MS = 7 * 24 * 60 * 60 * 1000;
export const LIMITE_POR_BARRIDO_LIMPIEZA = 1000;

/** Retención de archivos/carpetas temporales en disco (24 horas). */
export const RETENCION_ARCHIVOS_TEMP_MS = 24 * 60 * 60 * 1000;
export const DIRECTORIOS_TEMPORALES_UPLOADS = ["reportes-temp", "temp-fotos"] as const;

/** Retención de sesiones expiradas o cerradas en PostgreSQL (30 días). */
export const RETENCION_SESIONES_EXPIRADAS_MS = 30 * 24 * 60 * 60 * 1000;
