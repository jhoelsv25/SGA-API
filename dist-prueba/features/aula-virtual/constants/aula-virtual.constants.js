/**
 * Constantes y mensajes del aula virtual (RF-015: unidades y materiales de reforzamiento).
 */ "use strict";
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
    get ACCIONES_ACTIVIDAD_AULA () {
        return ACCIONES_ACTIVIDAD_AULA;
    },
    get CALCULOS_NOTA_INTENTOS () {
        return CALCULOS_NOTA_INTENTOS;
    },
    get CARPETA_INTERACCION () {
        return CARPETA_INTERACCION;
    },
    get CARPETA_MATERIALES () {
        return CARPETA_MATERIALES;
    },
    get CRON_RECORDATORIO_TAREAS () {
        return CRON_RECORDATORIO_TAREAS;
    },
    get DIAS_PLANIFICACION_POR_DEFECTO () {
        return DIAS_PLANIFICACION_POR_DEFECTO;
    },
    get ESTADOS_ENTREGA () {
        return ESTADOS_ENTREGA;
    },
    get ESTADOS_SOLICITUD_FECHA () {
        return ESTADOS_SOLICITUD_FECHA;
    },
    get ESTADOS_TAREA () {
        return ESTADOS_TAREA;
    },
    get EXTENSIONES_ADJUNTO_INTERACCION () {
        return EXTENSIONES_ADJUNTO_INTERACCION;
    },
    get EXTENSIONES_POR_TIPO () {
        return EXTENSIONES_POR_TIPO;
    },
    get JOB_RECORDATORIO_TAREAS () {
        return JOB_RECORDATORIO_TAREAS;
    },
    get LIMITE_DURO_SUBIDA_BYTES () {
        return LIMITE_DURO_SUBIDA_BYTES;
    },
    get MAX_ADJUNTOS_PUBLICACION_MURO () {
        return MAX_ADJUNTOS_PUBLICACION_MURO;
    },
    get MAX_ARCHIVOS_PUBLICACION_MURO () {
        return MAX_ARCHIVOS_PUBLICACION_MURO;
    },
    get MENSAJES_AULA_VIRTUAL () {
        return MENSAJES_AULA_VIRTUAL;
    },
    get MENSAJES_INTERACCION () {
        return MENSAJES_INTERACCION;
    },
    get MENSAJES_TAREA () {
        return MENSAJES_TAREA;
    },
    get MINUTOS_MAXIMO_EDICION_INTERACCION () {
        return MINUTOS_MAXIMO_EDICION_INTERACCION;
    },
    get REVELAR_RESPUESTAS () {
        return REVELAR_RESPUESTAS;
    },
    get ROLES_APRUEBAN_FECHA_DEFECTO () {
        return ROLES_APRUEBAN_FECHA_DEFECTO;
    },
    get ROLES_NOTIFICADOS_SOLICITUD () {
        return ROLES_NOTIFICADOS_SOLICITUD;
    },
    get ROLES_SEGUIMIENTO_MATERIALES () {
        return ROLES_SEGUIMIENTO_MATERIALES;
    },
    get ROL_ADMINISTRADOR () {
        return ROL_ADMINISTRADOR;
    },
    get TAMANO_MAXIMO_ADJUNTO_INTERACCION_BYTES () {
        return TAMANO_MAXIMO_ADJUNTO_INTERACCION_BYTES;
    },
    get TAMANO_MAXIMO_MB_POR_DEFECTO () {
        return TAMANO_MAXIMO_MB_POR_DEFECTO;
    },
    get TIPOS_MATERIAL () {
        return TIPOS_MATERIAL;
    },
    get TIPOS_MODERACION () {
        return TIPOS_MODERACION;
    },
    get TIPOS_PREGUNTA () {
        return TIPOS_PREGUNTA;
    },
    get TIPOS_TAREA () {
        return TIPOS_TAREA;
    },
    get VARIABLES_MATERIAL () {
        return VARIABLES_MATERIAL;
    },
    get VARIABLES_NOTA_PESO () {
        return VARIABLES_NOTA_PESO;
    },
    get VARIABLE_ROLES_APRUEBAN_FECHA () {
        return VARIABLE_ROLES_APRUEBAN_FECHA;
    },
    get mensajeFueraDePlazo () {
        return mensajeFueraDePlazo;
    },
    get mensajePlanificado () {
        return mensajePlanificado;
    }
});
const TIPOS_MATERIAL = [
    "documento",
    "presentacion",
    "hoja_calculo",
    "imagen",
    "audio",
    "video",
    "enlace"
];
const EXTENSIONES_POR_TIPO = {
    documento: [
        ".pdf",
        ".doc",
        ".docx"
    ],
    presentacion: [
        ".ppt",
        ".pptx",
        ".pdf"
    ],
    hoja_calculo: [
        ".xls",
        ".xlsx"
    ],
    imagen: [
        ".png",
        ".jpg",
        ".jpeg"
    ],
    audio: [
        ".mp3"
    ],
    video: [
        ".mp4"
    ]
};
const VARIABLES_MATERIAL = {
    DIAS_PLANIFICACION: "material.dias_planificacion",
    TAMANO_MAXIMO_MB: "material.tamano_maximo_mb"
};
const DIAS_PLANIFICACION_POR_DEFECTO = 7;
const TAMANO_MAXIMO_MB_POR_DEFECTO = 50;
const LIMITE_DURO_SUBIDA_BYTES = 500 * 1024 * 1024;
const ROLES_SEGUIMIENTO_MATERIALES = [
    "Administrador",
    "Director",
    "Subdirector"
];
const ROLES_NOTIFICADOS_SOLICITUD = [
    "Subdirector"
];
const VARIABLE_ROLES_APRUEBAN_FECHA = "materiales.aprobar_cambio_fecha";
const ROLES_APRUEBAN_FECHA_DEFECTO = [
    "Subdirector"
];
const ROL_ADMINISTRADOR = "Administrador";
const ESTADOS_SOLICITUD_FECHA = [
    "solicitada",
    "aprobada",
    "rechazada"
];
const CARPETA_MATERIALES = "materiales";
const MENSAJES_AULA_VIRTUAL = {
    AULA_AJENA: "Solo el docente asignado puede administrar esta aula virtual.",
    AULA_NO_ENCONTRADA: "El aula virtual no existe.",
    SIN_ACCESO_AULA: "No tiene acceso a esta aula virtual.",
    UNIDAD_NO_ENCONTRADA: "La unidad no existe.",
    MATERIAL_NO_ENCONTRADO: "El material no existe.",
    SOLICITUD_NO_ENCONTRADA: "La solicitud de cambio de fecha no existe.",
    BIMESTRE_NO_ENCONTRADO: "El bimestre no existe.",
    BIMESTRE_AJENO: "El bimestre no pertenece al año escolar de este curso.",
    FECHAS_UNIDAD_INVERTIDAS: "La fecha de fin de la unidad debe ser igual o posterior a la de inicio.",
    FECHA_FUERA_BIMESTRE: "La fecha programada debe estar dentro del bimestre.",
    FECHA_MUY_CERCANA: (dias)=>`Fuera de la semana de planificación, la fecha programada debe ser al menos ${dias} días después de hoy.`,
    FECHA_CONGELADA: "La fecha programada está congelada. Solicite el cambio al Subdirector.",
    FECHA_NO_CONGELADA: "La fecha programada aún no está congelada: edítela directamente.",
    FECHA_REQUERIDA: "Indique la fecha programada del material.",
    BLOQUE_CLASE_REQUERIDO: "Indique la fecha de la clase del bloque elegido.",
    BLOQUE_AJENO: "El bloque del horario no pertenece a este curso.",
    FECHA_NO_COINCIDE_BLOQUE: "La fecha elegida no corresponde al día de la semana del bloque.",
    SOLICITUD_ENVIADA: "Su solicitud de cambio de fecha fue enviada al Subdirector.",
    MOTIVO_REQUERIDO: "Indique el motivo del cambio de fecha.",
    SOLICITUD_REPETIDA: "Ya tiene una solicitud pendiente para este material.",
    SOLICITUD_RESUELTA: "La solicitud ya fue atendida.",
    RESPUESTA_REQUERIDA: "Indique la respuesta para el docente.",
    SOLO_PLANIFICADOS: "Solo los materiales planificados tienen fecha programada.",
    PUBLICADO_A_TIEMPO: "Material publicado a tiempo.",
    MATERIAL_EXTRA_PUBLICADO: "Material extra publicado. No cuenta en el IGM.",
    ARCHIVO_REQUERIDO: "Adjunte el archivo del material.",
    YA_PUBLICADO: "El material ya está publicado: use reemplazar.",
    NO_PUBLICADO: "El material aún no está publicado.",
    MATERIAL_RETIRADO: "El material está retirado.",
    SOLO_PUBLICADO_SE_RETIRA: "Solo se puede retirar un material ya publicado.",
    ARCHIVO_MUY_PESADO: (maximoMb)=>`El archivo supera el máximo de ${maximoMb} MB.`,
    FORMATO_NO_PERMITIDO: "Formato no permitido para el tipo de material elegido.",
    ENLACE_INVALIDO: "Ingrese un enlace válido que empiece con http:// o https://.",
    BIMESTRE_CERRADO: "El bimestre está cerrado. Ya no se pueden planificar materiales ni cambiar fechas.",
    SIN_PERMISO_RESOLVER: "No tiene permiso para aprobar o rechazar cambios de fecha."
};
const mensajePlanificado = (fechaDdMmAaaa)=>`Material planificado para el ${fechaDdMmAaaa}.`;
const mensajeFueraDePlazo = (fechaDdMmAaaa)=>`Material publicado fuera de plazo (fecha programada: ${fechaDdMmAaaa}).`;
const TIPOS_TAREA = [
    "trabajo",
    "proyecto",
    "cuestionario",
    "examen"
];
const TIPOS_PREGUNTA = [
    "opcion_unica",
    "opcion_multiple",
    "respuesta_corta"
];
const CALCULOS_NOTA_INTENTOS = [
    "mas_alta",
    "ultima",
    "promedio"
];
const REVELAR_RESPUESTAS = [
    "al_terminar_intentos",
    "despues_fecha_limite",
    "inmediato",
    "nunca"
];
const ESTADOS_TAREA = [
    "borrador",
    "publicada",
    "cerrada"
];
const ESTADOS_ENTREGA = [
    "en_progreso",
    "borrador",
    "entregada",
    "calificada",
    "devuelta"
];
const VARIABLES_NOTA_PESO = {
    EXAMEN: "nota.peso_examen",
    CUESTIONARIO: "nota.peso_cuestionario",
    TRABAJO: "nota.peso_trabajo",
    PROYECTO: "nota.peso_proyecto"
};
const MENSAJES_TAREA = {
    PUBLICADA: "Tarea publicada. Se notificó a los estudiantes.",
    FECHA_LIMITE_INVALIDA: "La fecha límite debe ser posterior a la fecha de publicación.",
    CUESTIONARIO_SIN_PREGUNTAS: "Agregue al menos una pregunta antes de publicar.",
    PREGUNTA_SIN_CORRECTA: "Marque al menos una opción correcta en cada pregunta cerrada.",
    ENTREGA_ENVIADA: "Tu entrega fue enviada.",
    INTENTO_CALIFICADO: (nota, restantes)=>`Obtuviste ${nota} de 20. Te quedan ${restantes} intentos.`,
    SIN_INTENTOS: "Ya usaste todos tus intentos.",
    FUERA_DE_PLAZO: "La fecha límite ya pasó. Esta tarea no acepta entregas tardías.",
    ENTREGA_TARDIA: "Tu entrega fue enviada fuera de plazo.",
    FORMATO_NO_PERMITIDO: "Formato de archivo no permitido para esta tarea.",
    NOTA_FUERA_DE_RANGO: "La nota debe estar entre 0 y 20.",
    PUNTAJE_FUERA_DE_RANGO: (maximo)=>`El puntaje de la pregunta debe estar entre 0 y ${maximo}.`,
    SIN_ENTREGA_AL_CIERRE: "Sin entrega al cierre del plazo.",
    ENTREGA_YA_CALIFICADA: "La entrega ya fue calificada. Pide al docente que te la devuelva para corregir.",
    TIEMPO_AGOTADO: "Se agotó el tiempo. Tu intento se envió con las respuestas marcadas.",
    BIMESTRE_CERRADO: "El bimestre está cerrado. Las notas ya no se pueden modificar.",
    TAREA_NO_ENCONTRADA: "La tarea no existe.",
    ENTREGA_NO_ENCONTRADA: "La entrega no existe.",
    MOTIVO_DEVOLUCION_REQUERIDO: "Indique la retroalimentación para devolver la entrega.",
    TRABAJO_SIN_INTENTOS: "El sistema no ofrece varios intentos para trabajos o proyectos porque tienen una sola entrega editable."
};
const JOB_RECORDATORIO_TAREAS = "verificar-recordatorios-tareas";
const CRON_RECORDATORIO_TAREAS = "*/5 6-22 * * *"; // Cada 5 minutos de 06:00 a 22:55 hora Lima
const TAMANO_MAXIMO_ADJUNTO_INTERACCION_BYTES = 10 * 1024 * 1024; // 10 MB
const MINUTOS_MAXIMO_EDICION_INTERACCION = 15;
const EXTENSIONES_ADJUNTO_INTERACCION = [
    ".pdf",
    ".png",
    ".jpg",
    ".jpeg",
    ".webp",
    ".gif",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".ppt",
    ".pptx",
    ".txt",
    ".csv",
    ".mp4",
    ".webm",
    ".mp3",
    ".wav",
    ".m4a"
];
const MAX_ARCHIVOS_PUBLICACION_MURO = 5;
const MAX_ADJUNTOS_PUBLICACION_MURO = 8;
const CARPETA_INTERACCION = "interaccion";
const TIPOS_MODERACION = [
    "publicacion",
    "comentario",
    "chat"
];
const ACCIONES_ACTIVIDAD_AULA = [
    "visualizo",
    "descargo",
    "abrio",
    "completo"
];
const MENSAJES_INTERACCION = {
    PUBLICACION_VACIA: "Escriba un texto o agregue un adjunto.",
    ADJUNTO_MUY_PESADO: "El adjunto supera el máximo de 10 MB.",
    FORMATO_ADJUNTO_NO_PERMITIDO: "Formato no permitido. Se aceptan imágenes, PDF, Office (Word, Excel, PowerPoint), texto, audio o video corto.",
    EDICION_FUERA_DE_PLAZO: "Solo puede editar dentro de los 15 minutos de publicado.",
    MOTIVO_REQUERIDO: "Indique el motivo para ocultar el contenido.",
    CONTENIDO_OCULTADO: "El contenido se ocultó para los estudiantes.",
    CONTENIDO_RESTAURADO: "El contenido volvió a estar visible.",
    SIN_ACCESO: "No participa en esta aula virtual.",
    ANIO_CERRADO: "El año escolar está cerrado. El muro y el chat son de solo lectura.",
    PUBLICACION_NO_ENCONTRADA: "La publicación no existe.",
    COMENTARIO_NO_ENCONTRADO: "El comentario no existe.",
    MENSAJE_NO_ENCONTRADO: "El mensaje no existe.",
    SOLO_DOCENTE_FIJA: "Solo el docente asignado puede fijar publicaciones.",
    SOLO_DOCENTE_MODERA: "Solo el docente puede moderar el contenido del curso.",
    SOLO_AUTOR_EDITA: "Solo el autor puede editar su contenido dentro del plazo permitido."
};

//# sourceMappingURL=aula-virtual.constants.js.map