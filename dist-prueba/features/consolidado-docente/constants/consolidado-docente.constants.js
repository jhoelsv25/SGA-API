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
    get CRON_RECORDAR_COMPROMISOS () {
        return CRON_RECORDAR_COMPROMISOS;
    },
    get DECISIONES_CONSOLIDADO () {
        return DECISIONES_CONSOLIDADO;
    },
    get DECISIONES_CON_COMPROMISO () {
        return DECISIONES_CON_COMPROMISO;
    },
    get DIAS_ULTIMA_SEMANA_BIMESTRE () {
        return DIAS_ULTIMA_SEMANA_BIMESTRE;
    },
    get ESTADOS_COMPROMISO () {
        return ESTADOS_COMPROMISO;
    },
    get ESTADOS_CONSOLIDADO () {
        return ESTADOS_CONSOLIDADO;
    },
    get ESTADOS_SOLICITUD_REVISION () {
        return ESTADOS_SOLICITUD_REVISION;
    },
    get ETIQUETAS_PENDIENTE () {
        return ETIQUETAS_PENDIENTE;
    },
    get JOB_RECORDAR_COMPROMISOS () {
        return JOB_RECORDAR_COMPROMISOS;
    },
    get MENSAJES_CONSOLIDADO () {
        return MENSAJES_CONSOLIDADO;
    },
    get RESULTADOS_COMPROMISO () {
        return RESULTADOS_COMPROMISO;
    },
    get ROL_DIRECTOR () {
        return ROL_DIRECTOR;
    },
    get TIPOS_PENDIENTE () {
        return TIPOS_PENDIENTE;
    },
    get VARIABLES_CONSOLIDADO () {
        return VARIABLES_CONSOLIDADO;
    },
    get mensajeCompromisoCerrado () {
        return mensajeCompromisoCerrado;
    },
    get mensajeCompromisoRegistrado () {
        return mensajeCompromisoRegistrado;
    },
    get mensajeConsolidadosGenerados () {
        return mensajeConsolidadosGenerados;
    },
    get mensajeNuevaVersion () {
        return mensajeNuevaVersion;
    },
    get mensajeRecordatorioCompromiso () {
        return mensajeRecordatorioCompromiso;
    }
});
const MENSAJES_CONSOLIDADO = {
    YA_EXISTE_CONSOLIDADO: "El docente ya tiene un consolidado vigente para este bimestre. Reábralo para actualizarlo.",
    BIMESTRE_AUN_ABIERTO: "Solo se puede generar el consolidado en la última semana del bimestre o después de cerrarlo.",
    ANIO_CERRADO: "El año escolar está cerrado. El Administrador debe reabrirlo para modificar consolidados.",
    CONSOLIDADO_REABIERTO: "Consolidado reabierto. Ya se pueden corregir las sesiones y ausencias del docente en este bimestre.",
    CIERRE_SIN_REAPERTURA: "Solo se puede cerrar la versión vigente de un consolidado reabierto.",
    REAPERTURA_NO_VIGENTE: "Solo se puede reabrir la versión vigente del consolidado.",
    NUEVO_CIERRE_SIN_MOTIVO: "Indique el motivo del cambio.",
    SOLICITUD_ENVIADA: "Su solicitud de revisión fue enviada al Director.",
    SOLICITUD_SIN_MOTIVO: "Indique el motivo de su solicitud.",
    SOLICITUD_REPETIDA: "Ya tiene una solicitud de revisión pendiente para este consolidado.",
    SOLICITUD_RECHAZADA_SIN_RESPUESTA: "Indique la respuesta para el docente.",
    CONSOLIDADO_CERRADO: "El consolidado de este bimestre está cerrado. Solicite su reapertura.",
    NO_ENCONTRADO: "Consolidado no encontrado.",
    SOLICITUD_NO_ENCONTRADA: "Solicitud de revisión no encontrada.",
    SOLICITUD_NO_PENDIENTE: "La solicitud de revisión ya fue resuelta.",
    NO_TIENE_PERMISO: "No tiene permiso para realizar esta acción.",
    COMPROMISO_DECISION_NO_ADMITE: "Solo se registran compromisos cuando la decisión es compromiso de mejora o llamada de atención.",
    COMPROMISO_SIN_DESCRIPCION: "Indique la descripción del compromiso.",
    COMPROMISO_FECHA_PASADA: "La fecha de revisión debe ser hoy o posterior.",
    COMPROMISO_CIERRE_SIN_OBSERVACION: "Indique la observación de cierre.",
    COMPROMISO_CERRADO: "El compromiso ya está cerrado. No se puede volver a cerrar.",
    COMPROMISO_ANULACION_SIN_MOTIVO: "Indique el motivo de la anulación.",
    COMPROMISO_ANULADO: "El compromiso está anulado.",
    COMPROMISO_NO_ENCONTRADO: "Compromiso no encontrado.",
    COMPROMISO_NO_EDITABLE: "El compromiso ya está cerrado. No se puede modificar.",
    COMPROMISO_SIN_CAMBIOS: "Indique una fecha de revisión o una descripción distinta.",
    COMPROMISOS_PENDIENTES_CAMBIO_DECISION: "Hay compromisos pendientes. Ciérrelos o anúlelos antes de cambiar la decisión.",
    ENTERADO: "Gracias. Quedó registrado que está enterado.",
    INFORME_MES_SIN_SESIONES: "No hay sesiones en el mes elegido para exportar.",
    SIN_PENDIENTES: "No hay pendientes de seguimiento.",
    VARIABLE_FALTANTE: (codigo)=>`Falta configurar la variable de sistema «${codigo}».`
};
const mensajeCompromisoRegistrado = (fechaRevision)=>`Compromiso registrado. Se le recordará el ${fechaRevision}.`;
const mensajeCompromisoCerrado = (resultado)=>resultado === "cumplido" ? "Compromiso marcado como cumplido." : "Compromiso marcado como no cumplido.";
const mensajeRecordatorioCompromiso = (apellido, descripcion)=>`Hoy se revisa el compromiso de ${apellido}: ${descripcion}.`;
const mensajeConsolidadosGenerados = (docentes, bimestre)=>`Consolidado del ${bimestre} generado para ${docentes} docentes.`;
const mensajeNuevaVersion = (version)=>`Se generó la versión ${version} del consolidado.`;
const DECISIONES_CONSOLIDADO = [
    "ninguna",
    "llamada_atencion",
    "compromiso_mejora",
    "derivado"
];
const ESTADOS_CONSOLIDADO = [
    "cerrado",
    "reabierto"
];
const ESTADOS_SOLICITUD_REVISION = [
    "solicitada",
    "aceptada",
    "rechazada"
];
const DIAS_ULTIMA_SEMANA_BIMESTRE = 7;
const ESTADOS_COMPROMISO = [
    "pendiente",
    "cumplido",
    "no_cumplido"
];
const RESULTADOS_COMPROMISO = [
    "cumplido",
    "no_cumplido"
];
const DECISIONES_CON_COMPROMISO = [
    "compromiso_mejora",
    "llamada_atencion"
];
const VARIABLES_CONSOLIDADO = {
    MINUTOS_HORA_PEDAGOGICA: "sesion.minutos_hora_pedagogica",
    DIAS_PARA_DECIDIR: "consolidado.dias_para_decidir",
    PLAZO_DESCARGO_DIAS: "ausencia.plazo_descargo_dias"
};
const JOB_RECORDAR_COMPROMISOS = "recordar-compromisos-de-consolidado";
const CRON_RECORDAR_COMPROMISOS = "0 7 * * 1-5";
const ROL_DIRECTOR = "Director";
const TIPOS_PENDIENTE = [
    "justificacion_sin_resolver",
    "descargo_vencido",
    "consolidado_sin_generar",
    "consolidado_sin_decision",
    "solicitud_revision_abierta",
    "compromiso_vencido"
];
const ETIQUETAS_PENDIENTE = {
    justificacion_sin_resolver: "Justificación sin resolver",
    descargo_vencido: "Ausencia con descargo vencido",
    consolidado_sin_generar: "Consolidado sin generar",
    consolidado_sin_decision: "Consolidado sin decisión",
    solicitud_revision_abierta: "Solicitud de revisión abierta",
    compromiso_vencido: "Compromiso vencido"
};

//# sourceMappingURL=consolidado-docente.constants.js.map