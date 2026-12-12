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
    get ALCANCES_LIBRETA () {
        return ALCANCES_LIBRETA;
    },
    get CARPETA_LIBRETAS () {
        return CARPETA_LIBRETAS;
    },
    get CONCURRENCIA_OCR_LIBRETAS () {
        return CONCURRENCIA_OCR_LIBRETAS;
    },
    get ESTADOS_LIBRETA () {
        return ESTADOS_LIBRETA;
    },
    get INSTRUCCION_OCR_LIBRETA () {
        return INSTRUCCION_OCR_LIBRETA;
    },
    get MAX_ARCHIVOS_POR_CARGA () {
        return MAX_ARCHIVOS_POR_CARGA;
    },
    get MAX_BYTES_PDF () {
        return MAX_BYTES_PDF;
    },
    get MENSAJES_LIBRETAS () {
        return MENSAJES_LIBRETAS;
    },
    get ROLES_HISTORIAL () {
        return ROLES_HISTORIAL;
    },
    get ROLES_PROGRAMAN () {
        return ROLES_PROGRAMAN;
    },
    get mensajeNoDisponible () {
        return mensajeNoDisponible;
    },
    get mensajeOtraSeccion () {
        return mensajeOtraSeccion;
    },
    get mensajeProgramadas () {
        return mensajeProgramadas;
    },
    get mensajePublicadas () {
        return mensajePublicadas;
    },
    get mensajeVistaPrevia () {
        return mensajeVistaPrevia;
    }
});
const MAX_ARCHIVOS_POR_CARGA = 50;
const MAX_BYTES_PDF = 5 * 1024 * 1024;
const CARPETA_LIBRETAS = "libretas";
const CONCURRENCIA_OCR_LIBRETAS = 4;
const INSTRUCCION_OCR_LIBRETA = "Extrae los datos de identificación del estudiante de esta libreta o informe de progreso escolar (SIAGIE). " + "Devuelve EXCLUSIVAMENTE un JSON válido sin texto adicional con las claves exactas: " + '{"codigoEstudiante": string | null, "dni": string | null, "nombreCompleto": string | null}. ' + "Si algún dato no aparece con claridad, devuelve null.";
const ALCANCES_LIBRETA = [
    "tutoria",
    "mis_secciones",
    "colegio"
];
const ESTADOS_LIBRETA = [
    "pendiente",
    "a_tiempo",
    "fuera_de_plazo"
];
const ROLES_PROGRAMAN = [
    "director",
    "subdirector",
    "administrador"
];
const ROLES_HISTORIAL = [
    "director",
    "subdirector",
    "administrador"
];
const MENSAJES_LIBRETAS = {
    ARCHIVO_INVALIDO: "Solo se aceptan archivos PDF de hasta 5 MB.",
    DEMASIADOS_ARCHIVOS: "Puede subir hasta 50 archivos por carga.",
    CODIGO_NO_RECONOCIDO: "No se encontró el código del estudiante en el archivo. Asígnelo manualmente.",
    SIN_PROGRAMAR: "El bimestre aún no tiene libretas programadas.",
    REEMPLAZO_SIN_MOTIVO: "Indique el motivo del reemplazo.",
    SIN_PERMISO_SECCION: "No tiene permiso para subir libretas de esta sección.",
    YA_PROGRAMADO: "El bimestre ya tiene libretas programadas.",
    SIN_PENDIENTES: "No hay libretas pendientes para cambiar la fecha límite.",
    SIN_ASIGNADAS: "No hay libretas asignadas para publicar.",
    SIN_ARCHIVOS: "Seleccione al menos un archivo PDF.",
    LIBRETA_NO_ENCONTRADA: "No se encontró la libreta.",
    ACCESO_DENEGADO: "No tiene acceso a esta libreta.",
    HISTORIAL_DENEGADO: "No tiene permiso para ver el historial de libretas.",
    PROGRAMAR_DENEGADO: "No tiene permiso para programar libretas.",
    ALCANCE_DENEGADO: "No tiene permiso para cambiar el alcance de las libretas.",
    PERIODO_NO_ENCONTRADO: "No se encontró el bimestre.",
    ANIO_NO_DISPONIBLE: "No hay un año lectivo en curso.",
    ANIO_CERRADO: "El año escolar está cerrado. Pida al Administrador que lo reabra para cargar libretas.",
    ASIGNACION_INVALIDA: "La asignación manual no corresponde a un archivo sin reconocer."
};
function mensajeProgramadas(cantidad, bimestre, fechaLimite) {
    return `Se programaron ${cantidad} libretas del ${bimestre} con fecha límite ${fechaLimite}.`;
}
function mensajeVistaPrevia(asignadas, sinReconocer, otraSeccion) {
    return `${asignadas} libretas asignadas, ${sinReconocer} sin reconocer, ${otraSeccion} de otra sección.`;
}
function mensajePublicadas(cantidad) {
    return `Se publicaron ${cantidad} libretas. Se notificó a los estudiantes y apoderados.`;
}
function mensajeOtraSeccion(nombre) {
    return `El estudiante ${nombre} no pertenece a esta sección.`;
}
function mensajeNoDisponible(bimestre) {
    return `Tu libreta del ${bimestre} aún no está disponible.`;
}

//# sourceMappingURL=libretas.constants.js.map