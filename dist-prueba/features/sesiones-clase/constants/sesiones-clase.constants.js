"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get CARPETA_JUSTIFICACIONES () {
        return CARPETA_JUSTIFICACIONES;
    },
    get CRONS_CERRAR_SESIONES_VENCIDAS () {
        return CRONS_CERRAR_SESIONES_VENCIDAS;
    },
    get CRON_AVISAR_JUSTIFICACIONES_VENCIDAS () {
        return CRON_AVISAR_JUSTIFICACIONES_VENCIDAS;
    },
    get CRON_CERRAR_SESIONES () {
        return CRON_CERRAR_SESIONES;
    },
    get CRON_EVALUAR_ALERTAS () {
        return CRON_EVALUAR_ALERTAS;
    },
    get CRON_GENERAR_SESIONES () {
        return CRON_GENERAR_SESIONES;
    },
    get ESTADOS_JUSTIFICACION () {
        return ESTADOS_JUSTIFICACION;
    },
    get ESTADOS_SESION () {
        return ESTADOS_SESION;
    },
    get JOB_AVISAR_JUSTIFICACIONES_VENCIDAS () {
        return JOB_AVISAR_JUSTIFICACIONES_VENCIDAS;
    },
    get JOB_CERRAR_SESIONES () {
        return JOB_CERRAR_SESIONES;
    },
    get JOB_CERRAR_SESIONES_VENCIDAS () {
        return JOB_CERRAR_SESIONES_VENCIDAS;
    },
    get JOB_EVALUAR_ALERTAS () {
        return JOB_EVALUAR_ALERTAS;
    },
    get JOB_GENERAR_SESIONES () {
        return JOB_GENERAR_SESIONES;
    },
    get JUSTIFICACION_ARCHIVO_MAX_BYTES () {
        return JUSTIFICACION_ARCHIVO_MAX_BYTES;
    },
    get MENSAJES_COMENTARIOS_SESION () {
        return MENSAJES_COMENTARIOS_SESION;
    },
    get MENSAJES_CONTINGENCIA () {
        return MENSAJES_CONTINGENCIA;
    },
    get MENSAJES_SALIDA_REAL () {
        return MENSAJES_SALIDA_REAL;
    },
    get MENSAJES_SESION () {
        return MENSAJES_SESION;
    },
    get MOTIVOS_CON_AVISO_NORMA () {
        return MOTIVOS_CON_AVISO_NORMA;
    },
    get MOTIVO_OTRO () {
        return MOTIVO_OTRO;
    },
    get MOTIVO_PERMISO_PERSONAL () {
        return MOTIVO_PERMISO_PERSONAL;
    },
    get OBSERVACION_SIN_SALIDA () {
        return OBSERVACION_SIN_SALIDA;
    },
    get PREFIJO_SALIDA_REGISTRADA () {
        return PREFIJO_SALIDA_REGISTRADA;
    },
    get PROPOSITO_EQUIPO_SESIONES () {
        return PROPOSITO_EQUIPO_SESIONES;
    },
    get ROLES_ALERTA_SESION () {
        return ROLES_ALERTA_SESION;
    },
    get ROLES_APROBADOR_JUSTIFICACION () {
        return ROLES_APROBADOR_JUSTIFICACION;
    },
    get ROLES_REGISTRAN_SALIDA_REAL () {
        return ROLES_REGISTRAN_SALIDA_REAL;
    },
    get SUSTENTO_SALIDA_MAXIMO () {
        return SUSTENTO_SALIDA_MAXIMO;
    },
    get TIPO_BLOQUE_CLASE () {
        return TIPO_BLOQUE_CLASE;
    },
    get VARIABLES_ALERTA () {
        return VARIABLES_ALERTA;
    },
    get VARIABLES_JUSTIFICACION () {
        return VARIABLES_JUSTIFICACION;
    },
    get VARIABLES_SESION () {
        return VARIABLES_SESION;
    },
    get VARIABLE_ROLES_COMENTAR_SEGUIMIENTO () {
        return VARIABLE_ROLES_COMENTAR_SEGUIMIENTO;
    },
    get VARIABLE_ROLES_CONTINGENCIA () {
        return VARIABLE_ROLES_CONTINGENCIA;
    },
    get VARIABLE_ROLES_EDICION_TEMA () {
        return VARIABLE_ROLES_EDICION_TEMA;
    },
    get mensajeAlertaMinutos () {
        return mensajeAlertaMinutos;
    },
    get mensajeAlertaSalida () {
        return mensajeAlertaSalida;
    },
    get mensajeAntesDeVentana () {
        return mensajeAntesDeVentana;
    },
    get mensajeContadorPermisos () {
        return mensajeContadorPermisos;
    },
    get mensajeIngreso () {
        return mensajeIngreso;
    },
    get mensajeIngresoConRetraso () {
        return mensajeIngresoConRetraso;
    },
    get mensajeSalidaCumplida () {
        return mensajeSalidaCumplida;
    },
    get mensajeSalidaParcial () {
        return mensajeSalidaParcial;
    },
    get mensajeSolicitudVencida () {
        return mensajeSolicitudVencida;
    },
    get mensajeTopePermisosSuperado () {
        return mensajeTopePermisosSuperado;
    }
});
const ESTADOS_SESION = [
    "pendiente",
    "en_curso",
    "cumplida",
    "parcial",
    "no_cumplida",
    "justificada",
    "reprogramada"
];
const ESTADOS_JUSTIFICACION = [
    "solicitada",
    "aprobada",
    "rechazada"
];
const MOTIVO_PERMISO_PERSONAL = "permiso_personal";
const MOTIVO_OTRO = "otro";
const MOTIVOS_CON_AVISO_NORMA = [
    "permiso_personal",
    "licencia"
];
const PROPOSITO_EQUIPO_SESIONES = "sesiones";
const TIPO_BLOQUE_CLASE = "clase";
const OBSERVACION_SIN_SALIDA = "Sin firma de salida";
const VARIABLES_SESION = {
    MINUTOS_ANTES_FIRMA_INGRESO: "sesion.minutos_antes_firma_ingreso",
    TOLERANCIA_INGRESO: "sesion.tolerancia_ingreso_min",
    TOLERANCIA_SALIDA: "sesion.tolerancia_salida_min",
    SALIDA_AUTOMATICA: "sesion.salida_automatica_sin_firma",
    PERMITIR_FIRMA_WEB: "sesion.permitir_firma_web"
};
const VARIABLE_ROLES_CONTINGENCIA = "sesion.roles_firma_contingencia";
const VARIABLE_ROLES_EDICION_TEMA = "sesion.roles_edicion_tema_cerrado";
const VARIABLE_ROLES_COMENTAR_SEGUIMIENTO = "sesion.roles_comentar_seguimiento";
const MENSAJES_COMENTARIOS_SESION = {
    SIN_PERMISO: "Su perfil no puede comentar el seguimiento de esta sesión.",
    FALTA_TEXTO: "Escriba el comentario.",
    SIMULACION: "No se puede comentar mientras se simula otro usuario."
};
const MENSAJES_CONTINGENCIA = {
    SIN_PERMISO: "Su rol no está habilitado para firmar por contingencia.",
    FALTA_MOTIVO: "Indique el motivo de la firma por contingencia."
};
const ROLES_REGISTRAN_SALIDA_REAL = [
    "Director",
    "Subdirector"
];
const PREFIJO_SALIDA_REGISTRADA = "Salida registrada con sustento: ";
const SUSTENTO_SALIDA_MAXIMO = 400;
const MENSAJES_SALIDA_REAL = {
    FALTA_SUSTENTO: "Indique el sustento de la salida.",
    HORA_INVALIDA: "Indique la hora de salida en formato HH:mm.",
    NO_APLICA: "Solo se registra la salida de una sesión que quedó sin firma de salida.",
    HORA_FUTURA: "La hora de salida no puede ser posterior a la hora actual.",
    horaAnterior: (ingreso)=>`La hora de salida no puede ser anterior al ingreso (${ingreso}).`,
    registrada: (hora, minutos)=>minutos === 0 ? `Salida registrada a las ${hora}. Sesión cumplida.` : `Salida registrada a las ${hora}. Sesión parcial: ${minutos} minutos perdidos.`
};
const VARIABLES_JUSTIFICACION = {
    AVISO_DIAS: "sesion.justificacion_aviso_dias",
    MOTIVOS_CON_DOCUMENTO: "sesion.justificacion_motivos_con_documento",
    PERMISOS_MAX_ANIO: "sesion.permisos_personales_max_anio"
};
const VARIABLES_ALERTA = {
    SALIDA_MINUTOS: "sesion.alerta_salida_minutos",
    UMBRAL_DIA: "sesion.alerta_minutos_perdidos_umbral",
    UMBRAL_SEMANA: "sesion.alerta_minutos_perdidos_umbral_semana"
};
const ROLES_ALERTA_SESION = [
    "Subdirector",
    "Director"
];
const JOB_EVALUAR_ALERTAS = "evaluar-alertas-de-sesiones";
const CRON_EVALUAR_ALERTAS = "* 6-22 * * 1-5";
const JOB_AVISAR_JUSTIFICACIONES_VENCIDAS = "avisar-justificaciones-vencidas";
const CRON_AVISAR_JUSTIFICACIONES_VENCIDAS = "30 6 * * 1-5";
const JUSTIFICACION_ARCHIVO_MAX_BYTES = 10 * 1024 * 1024;
const CARPETA_JUSTIFICACIONES = "justificaciones";
const ROLES_APROBADOR_JUSTIFICACION = [
    "Subdirector"
];
const JOB_GENERAR_SESIONES = "generar-sesiones-del-dia";
const JOB_CERRAR_SESIONES_VENCIDAS = "cerrar-sesiones-vencidas";
const JOB_CERRAR_SESIONES = "cerrar-sesiones-del-dia";
const CRON_GENERAR_SESIONES = "0 5 * * *";
const CRONS_CERRAR_SESIONES_VENCIDAS = [
    {
        id: `${JOB_CERRAR_SESIONES_VENCIDAS}-00-45`,
        pattern: "0,45 8,11,14,17,20,23 * * *"
    },
    {
        id: `${JOB_CERRAR_SESIONES_VENCIDAS}-30`,
        pattern: "30 9,12,15,18,21 * * *"
    },
    {
        id: `${JOB_CERRAR_SESIONES_VENCIDAS}-15`,
        pattern: "15 10,13,16,19,22 * * *"
    }
];
const CRON_CERRAR_SESIONES = "55 23 * * *";
const MENSAJES_SESION = {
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
    TEMA_CERRADO: "El tema ya no se puede corregir: la sesión terminó. Solicítelo a un rol autorizado.",
    VARIABLE_FALTANTE: (codigo)=>`Falta configurar la variable de sistema «${codigo}».`,
    RANGO_INVALIDO: "La fecha de fin debe ser posterior al inicio.",
    FIRMA_WEB_DESHABILITADA: "La firma desde la web no está habilitada. Use un equipo kiosko autorizado.",
    FIRMA_BLOQUEADA_SIMULACION: "No puede firmar sesiones de clase mientras usa la vista simulada."
};
const mensajeContadorPermisos = (usados, tope)=>`Lleva ${usados} de ${tope} días de permiso personal este año.`;
const mensajeTopePermisosSuperado = (tope)=>`Con esta aprobación superará los ${tope} días de permiso personal al año. ¿Desea continuar?`;
const mensajeSolicitudVencida = (docente, curso, seccion, fecha, dias)=>`La justificación de ${docente} (${curso} – ${seccion}, ${fecha}) lleva ${dias} días sin respuesta.`;
const mensajeAlertaSalida = (curso, seccion, profesor, faltan)=>faltan > 0 ? `${curso} – ${seccion} (prof. ${profesor}): faltan ${faltan} minutos y no hay firma de salida.` : `${curso} – ${seccion} (prof. ${profesor}): la clase terminó y no hay firma de salida.`;
const mensajeAlertaMinutos = (apellido, minutos, umbral, periodo)=>`El docente ${apellido} acumula ${minutos} minutos perdidos ${periodo === "dia" ? "hoy" : "esta semana"} (umbral: ${umbral}).`;
const mensajeIngreso = (hora, curso, seccion)=>`Ingreso firmado a las ${hora}. ${curso} – ${seccion}.`;
const mensajeIngresoConRetraso = (hora, minutos)=>`Ingreso firmado a las ${hora} con ${minutos} minutos de retraso.`;
const mensajeSalidaCumplida = (hora)=>`Salida firmada a las ${hora}. Sesión cumplida.`;
const mensajeSalidaParcial = (hora, minutos)=>`Salida firmada a las ${hora}. Sesión parcial: ${minutos} minutos perdidos.`;
const mensajeAntesDeVentana = (hora)=>`Aún no puede firmar. El ingreso se habilita a las ${hora}.`;

//# sourceMappingURL=sesiones-clase.constants.js.map