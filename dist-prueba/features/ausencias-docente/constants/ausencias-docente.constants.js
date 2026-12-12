/**
 * Constantes de dominio para el módulo de Ausencias y Supervisión Docente (RF-012).
 */ /** Motivos válidos para registrar una ausencia docente. */ /** Los valores están en la tabla del sistema `motivo_ausencia` (RF-026). */ "use strict";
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
    get FOTO_MIME_TYPES () {
        return FOTO_MIME_TYPES;
    },
    get FOTO_TAMANO_MAXIMO_BYTES () {
        return FOTO_TAMANO_MAXIMO_BYTES;
    },
    get MENSAJES_AUSENCIA () {
        return MENSAJES_AUSENCIA;
    },
    get VALORES_DEFECTO_AUSENCIA () {
        return VALORES_DEFECTO_AUSENCIA;
    },
    get VARIABLES_AUSENCIA () {
        return VARIABLES_AUSENCIA;
    }
});
const FOTO_TAMANO_MAXIMO_BYTES = 5 * 1024 * 1024; // 5 MB
const FOTO_MIME_TYPES = [
    "image/png",
    "image/jpeg"
];
const VARIABLES_AUSENCIA = {
    PLAZO_DESCARGO_DIAS: "ausencia.plazo_descargo_dias",
    PLAZO_CORRECCION_HORAS: "ausencia.plazo_correccion_horas"
};
const VALORES_DEFECTO_AUSENCIA = {
    PLAZO_DESCARGO_DIAS: 7,
    PLAZO_CORRECCION_HORAS: 24
};
const MENSAJES_AUSENCIA = {
    AUSENCIA_REGISTRADA: (minutos)=>`Ausencia registrada: ${minutos} minutos. Se notificó al docente.`,
    HORAS_INVERTIDAS: "La hora final debe ser posterior a la hora inicial.",
    FUERA_HORARIO_SESION: (horario)=>`El tramo debe estar dentro del horario de la sesión (${horario}).`,
    FUERA_DE_FIRMAS: (desde, hasta)=>`El tramo debe estar entre las firmas del docente (${desde} a ${hasta}): lo anterior al ingreso y lo posterior a la salida ya cuenta como minutos perdidos.`,
    TRAMOS_SUPERPUESTOS: "El tramo se cruza con otra ausencia registrada en esta sesión.",
    FALTA_OBSERVACION: "Describa la situación cuando el motivo es «Otro».",
    FOTO_INVALIDA: "Las fotos deben ser PNG o JPG de hasta 5 MB.",
    CORRECCION_FUERA_DE_PLAZO: "Ya no se puede corregir esta ausencia. Puede anularla indicando el motivo.",
    ANULACION_SIN_MOTIVO: "Indique el motivo de la anulación.",
    CORRECCION_SIN_MOTIVO: "Indique el motivo del cambio.",
    DESCARGO_ENVIADO: "Su descargo fue registrado.",
    DESCARGO_FUERA_DE_PLAZO: (fecha)=>`El plazo para presentar su descargo venció el ${fecha}.`,
    DESCARGO_REPETIDO: "Ya presentó su descargo para esta ausencia.",
    BIMESTRE_CERRADO: "El bimestre está cerrado o consolidado. Las ausencias ya no se pueden modificar.",
    SESION_FUTURA: "Solo se pueden registrar ausencias en sesiones de hoy o anteriores.",
    METADATOS_FOTOS_INVALIDOS: "El formato de los metadatos de fotos es inválido.",
    AUSENCIA_NO_VIGENTE: "Solo se puede modificar o anular la versión vigente de la ausencia.",
    AUSENCIA_YA_ANULADA: "La ausencia ya se encuentra anulada."
};

//# sourceMappingURL=ausencias-docente.constants.js.map