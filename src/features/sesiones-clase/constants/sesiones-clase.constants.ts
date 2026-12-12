export const ESTADOS_SESION = [
  "pendiente",
  "en_curso",
  "cumplida",
  "parcial",
  "no_cumplida",
  "justificada",
  "reprogramada",
] as const;
export type EstadoSesion = (typeof ESTADOS_SESION)[number];

export const ESTADOS_JUSTIFICACION = ["solicitada", "aprobada", "rechazada"] as const;
export type EstadoJustificacion = (typeof ESTADOS_JUSTIFICACION)[number];

/** Los motivos están en la tabla del sistema `motivo_justificacion` (RF-026). */
export type MotivoJustificacion = string;
export const MOTIVO_PERMISO_PERSONAL: MotivoJustificacion = "permiso_personal";
export const MOTIVO_OTRO: MotivoJustificacion = "otro";
/** Motivos cuya solicitud no da derecho al permiso o licencia (Lineamientos MINEDU, art. 3). */
export const MOTIVOS_CON_AVISO_NORMA: readonly MotivoJustificacion[] = [
  "permiso_personal",
  "licencia",
];

export const PROPOSITO_EQUIPO_SESIONES = "sesiones";
export const TIPO_BLOQUE_CLASE = "clase";
export const OBSERVACION_SIN_SALIDA = "Sin firma de salida";

/** Variables de sistema (RF-004 HU4) que configuran la firma (RF-011 V2). */
export const VARIABLES_SESION = {
  MINUTOS_ANTES_FIRMA_INGRESO: "sesion.minutos_antes_firma_ingreso",
  TOLERANCIA_INGRESO: "sesion.tolerancia_ingreso_min",
  TOLERANCIA_SALIDA: "sesion.tolerancia_salida_min",
  SALIDA_AUTOMATICA: "sesion.salida_automatica_sin_firma",
  PERMITIR_FIRMA_WEB: "sesion.permitir_firma_web",
} as const;

/** RF-011 V6: roles que firman por el docente cuando el kiosko no funciona. */
export const VARIABLE_ROLES_CONTINGENCIA = "sesion.roles_firma_contingencia";
/** Roles que corrigen el tema de una sesión ya terminada o cerrada (reunión del 2026-12-11). */
export const VARIABLE_ROLES_EDICION_TEMA = "sesion.roles_edicion_tema_cerrado";

/** Roles que dejan comentarios en el seguimiento de una sesión; el docente de la sesión siempre puede. */
export const VARIABLE_ROLES_COMENTAR_SEGUIMIENTO = "sesion.roles_comentar_seguimiento";

export const MENSAJES_COMENTARIOS_SESION = {
  SIN_PERMISO: "Su perfil no puede comentar el seguimiento de esta sesión.",
  FALTA_TEXTO: "Escriba el comentario.",
  SIMULACION: "No se puede comentar mientras se simula otro usuario.",
} as const;

export const MENSAJES_CONTINGENCIA = {
  SIN_PERMISO: "Su rol no está habilitado para firmar por contingencia.",
  FALTA_MOTIVO: "Indique el motivo de la firma por contingencia.",
} as const;

/** RF-011 V8: quién registra la salida real de una sesión que quedó sin firma. */
export const ROLES_REGISTRAN_SALIDA_REAL = ["Director", "Subdirector"] as const;
export const PREFIJO_SALIDA_REGISTRADA = "Salida registrada con sustento: ";
export const SUSTENTO_SALIDA_MAXIMO = 400;
export const MENSAJES_SALIDA_REAL = {
  FALTA_SUSTENTO: "Indique el sustento de la salida.",
  HORA_INVALIDA: "Indique la hora de salida en formato HH:mm.",
  NO_APLICA: "Solo se registra la salida de una sesión que quedó sin firma de salida.",
  HORA_FUTURA: "La hora de salida no puede ser posterior a la hora actual.",
  horaAnterior: (ingreso: string): string =>
    `La hora de salida no puede ser anterior al ingreso (${ingreso}).`,
  registrada: (hora: string, minutos: number): string =>
    minutos === 0
      ? `Salida registrada a las ${hora}. Sesión cumplida.`
      : `Salida registrada a las ${hora}. Sesión parcial: ${minutos} minutos perdidos.`,
} as const;

/** Variables de sistema de las justificaciones (RF-004 V3, RF-011 V3). */
export const VARIABLES_JUSTIFICACION = {
  AVISO_DIAS: "sesion.justificacion_aviso_dias",
  MOTIVOS_CON_DOCUMENTO: "sesion.justificacion_motivos_con_documento",
  PERMISOS_MAX_ANIO: "sesion.permisos_personales_max_anio",
} as const;

/** Variables de sistema de las alertas del panel (RF-004 V3, RF-011 V3). */
export const VARIABLES_ALERTA = {
  SALIDA_MINUTOS: "sesion.alerta_salida_minutos",
  UMBRAL_DIA: "sesion.alerta_minutos_perdidos_umbral",
  UMBRAL_SEMANA: "sesion.alerta_minutos_perdidos_umbral_semana",
} as const;

/** Roles que reciben las alertas del seguimiento (RF-011 V3). */
export const ROLES_ALERTA_SESION = ["Subdirector", "Director"] as const;

export const JOB_EVALUAR_ALERTAS = "evaluar-alertas-de-sesiones";
/** Cada minuto, de lunes a viernes en horario escolar (hora de Lima), para alertas y recordatorios exactos de inicio. */
export const CRON_EVALUAR_ALERTAS = "* 6-22 * * 1-5";

/** Revisión diaria de justificaciones sin respuesta (RF-011 V3, RF-019 V2). */
export const JOB_AVISAR_JUSTIFICACIONES_VENCIDAS = "avisar-justificaciones-vencidas";
export const CRON_AVISAR_JUSTIFICACIONES_VENCIDAS = "30 6 * * 1-5";
/** Quién resuelve las justificaciones; el Director las consulta pero no las resuelve (P-49). */
/** RF-011 V7: archivo de la justificación (menos de 10 MB). */
export const JUSTIFICACION_ARCHIVO_MAX_BYTES = 10 * 1024 * 1024;
export const CARPETA_JUSTIFICACIONES = "justificaciones";

export const ROLES_APROBADOR_JUSTIFICACION = ["Subdirector"] as const;

export const JOB_GENERAR_SESIONES = "generar-sesiones-del-dia";
export const JOB_CERRAR_SESIONES_VENCIDAS = "cerrar-sesiones-vencidas";
export const JOB_CERRAR_SESIONES = "cerrar-sesiones-del-dia";
/** A primera hora se generan; cada 45 min desde las 08:00 se cierran las vencidas; al final del día se cierra la jornada (hora de Lima). */
export const CRON_GENERAR_SESIONES = "0 5 * * *";
/** Ciclo exacto cada 45 minutos a partir de las 08:00 (08:00, 08:45, 09:30, 10:15, …, 23:45). */
export const CRONS_CERRAR_SESIONES_VENCIDAS = [
  { id: `${JOB_CERRAR_SESIONES_VENCIDAS}-00-45`, pattern: "0,45 8,11,14,17,20,23 * * *" },
  { id: `${JOB_CERRAR_SESIONES_VENCIDAS}-30`, pattern: "30 9,12,15,18,21 * * *" },
  { id: `${JOB_CERRAR_SESIONES_VENCIDAS}-15`, pattern: "15 10,13,16,19,22 * * *" },
] as const;
export const CRON_CERRAR_SESIONES = "55 23 * * *";

export const MENSAJES_SESION = {
  FALTA_TEMA: "Ingrese el tema de la sesión para firmar el ingreso.",
  SESION_TERMINADA: "La sesión ya terminó. No se puede firmar el ingreso.",
  SIN_SESIONES_HOY: "No tiene sesiones programadas para hoy.",
  SESION_AJENA: "Esta sesión está asignada a otro docente.",
  EQUIPO_NO_AUTORIZADO: "Este equipo no está autorizado. Comuníquese con el área de TI.",
  BIMESTRE_CERRADO: "El bimestre está cerrado. La sesión ya no se puede modificar.",
  JUSTIFICACION_ENVIADA: "Su justificación fue enviada al subdirector.",
  JUSTIFICACION_SIN_MOTIVO: "Elija el motivo de la justificación.",
  JUSTIFICACION_SIN_DOCUMENTO: "Para este motivo debe adjuntar un documento.",
  JUSTIFICACION_ARCHIVO_INVALIDO: "Adjunte un PDF, una imagen o un documento Word menor de 10 MB.",
  JUSTIFICACION_ARCHIVO_NO_GUARDADO: "No se pudo guardar el archivo. Intente nuevamente.",
  JUSTIFICACION_SIN_OBSERVACION: "Indique la observación del motivo «Otro».",
  AVISO_NORMA: "Presentar la solicitud no da derecho al permiso o licencia; debe ser aprobada.",
  JUSTIFICACION_APROBADA: "Sesión justificada.",
  JUSTIFICACION_RECHAZADA: "La justificación fue rechazada.",
  RECHAZO_SIN_COMENTARIO: "Indique el motivo del rechazo.",
  SOLO_DOCENTES: "Este kiosko es solo para docentes.",
  SESION_NO_ENCONTRADA: "La sesión no existe.",
  INGRESO_YA_FIRMADO: "El ingreso de esta sesión ya está firmado.",
  SALIDA_SIN_INGRESO: "Primero firme el ingreso de la sesión.",
  SALIDA_YA_FIRMADA: "La salida de esta sesión ya está firmada.",
  SOLO_NO_CUMPLIDA: "Solo se puede justificar una sesión no cumplida.",
  JUSTIFICACION_EN_CURSO: "Esta sesión ya tiene una justificación solicitada o aprobada.",
  SIN_JUSTIFICACION_SOLICITADA: "La sesión no tiene una justificación por revisar.",
  REEMPLAZO_SOLO_PENDIENTE: "Solo se puede asignar un reemplazo a una sesión sin firmar.",
  REEMPLAZO_MISMO_DOCENTE: "La sesión ya está asignada a ese docente.",
  DOCENTE_NO_DISPONIBLE: "El docente no existe o no está activo.",
  SESION_NO_ES_SUYA: "Solo el docente de la sesión puede hacer esta acción.",
  TEMA_CERRADO:
    "El tema ya no se puede corregir: la sesión terminó. Solicítelo a un rol autorizado.",
  VARIABLE_FALTANTE: (codigo: string) => `Falta configurar la variable de sistema «${codigo}».`,
  RANGO_INVALIDO: "La fecha de fin debe ser posterior al inicio.",
  FIRMA_WEB_DESHABILITADA:
    "La firma desde la web no está habilitada. Use un equipo kiosko autorizado.",
  FIRMA_BLOQUEADA_SIMULACION: "No puede firmar sesiones de clase mientras usa la vista simulada.",
} as const;

export const mensajeContadorPermisos = (usados: number, tope: number): string =>
  `Lleva ${usados} de ${tope} días de permiso personal este año.`;

export const mensajeTopePermisosSuperado = (tope: number): string =>
  `Con esta aprobación superará los ${tope} días de permiso personal al año. ¿Desea continuar?`;

export const mensajeSolicitudVencida = (
  docente: string,
  curso: string,
  seccion: string,
  fecha: string,
  dias: number,
): string =>
  `La justificación de ${docente} (${curso} – ${seccion}, ${fecha}) lleva ${dias} días sin respuesta.`;

export const mensajeAlertaSalida = (
  curso: string,
  seccion: string,
  profesor: string,
  faltan: number,
): string =>
  faltan > 0
    ? `${curso} – ${seccion} (prof. ${profesor}): faltan ${faltan} minutos y no hay firma de salida.`
    : `${curso} – ${seccion} (prof. ${profesor}): la clase terminó y no hay firma de salida.`;

export const mensajeAlertaMinutos = (
  apellido: string,
  minutos: number,
  umbral: number,
  periodo: "dia" | "semana",
): string =>
  `El docente ${apellido} acumula ${minutos} minutos perdidos ${
    periodo === "dia" ? "hoy" : "esta semana"
  } (umbral: ${umbral}).`;

export const mensajeIngreso = (hora: string, curso: string, seccion: string): string =>
  `Ingreso firmado a las ${hora}. ${curso} – ${seccion}.`;

export const mensajeIngresoConRetraso = (hora: string, minutos: number): string =>
  `Ingreso firmado a las ${hora} con ${minutos} minutos de retraso.`;

export const mensajeSalidaCumplida = (hora: string): string =>
  `Salida firmada a las ${hora}. Sesión cumplida.`;

export const mensajeSalidaParcial = (hora: string, minutos: number): string =>
  `Salida firmada a las ${hora}. Sesión parcial: ${minutos} minutos perdidos.`;

export const mensajeAntesDeVentana = (hora: string): string =>
  `Aún no puede firmar. El ingreso se habilita a las ${hora}.`;
