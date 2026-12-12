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
    get ESTADOS_ASISTENCIA () {
        return ESTADOS_ASISTENCIA;
    },
    get ESTADOS_MARCABLES_DOCENTE () {
        return ESTADOS_MARCABLES_DOCENTE;
    },
    get MENSAJES_ASISTENCIA () {
        return MENSAJES_ASISTENCIA;
    },
    get ROLES_CONSULTA_ASISTENCIA () {
        return ROLES_CONSULTA_ASISTENCIA;
    },
    get ROLES_JUSTIFICAN_FALTA () {
        return ROLES_JUSTIFICAN_FALTA;
    },
    get mensajeAsistenciaGuardada () {
        return mensajeAsistenciaGuardada;
    }
});
const ESTADOS_ASISTENCIA = [
    "presente",
    "tardanza",
    "falta",
    "falta_justificada"
];
const ESTADOS_MARCABLES_DOCENTE = [
    "presente",
    "tardanza",
    "falta"
];
const ROLES_CONSULTA_ASISTENCIA = [
    "Administrador",
    "Director",
    "Subdirector",
    "Secretaria"
];
const ROLES_JUSTIFICAN_FALTA = [
    "Administrador",
    "Secretaria"
];
const MENSAJES_ASISTENCIA = {
    FUERA_DE_PLAZO: "La asistencia de esta sesión ya no se puede modificar.",
    SESION_AJENA: "Solo el docente que dicta la sesión puede tomar su asistencia.",
    SESION_NO_ENCONTRADA: "La sesión no existe.",
    SESION_SIN_FIRMA: "Firme el ingreso de la sesión antes de tomar su asistencia.",
    ASISTENCIA_NO_ENCONTRADA: "El registro de asistencia no existe.",
    SOLO_FALTA_SE_JUSTIFICA: "Solo se puede justificar una falta.",
    MOTIVO_REQUERIDO: "Indique el motivo de la justificación.",
    SIN_PERMISO_JUSTIFICAR: "Solo la Secretaria o el tutor de la sección pueden justificar una falta.",
    SIN_PERMISO_CONSULTA: "No tiene permiso para consultar la asistencia de este estudiante.",
    SIN_PERMISO_SECCION: "Solo el tutor de la sección puede consultar su asistencia.",
    ESTUDIANTE_NO_ENCONTRADO: "El estudiante no existe.",
    SECCION_NO_ENCONTRADA: "La sección no existe.",
    MATRICULA_NO_VIGENTE: "El estudiante no tiene matrícula en esa sección.",
    RANGO_INVALIDO: "La fecha de fin debe ser posterior al inicio.",
    ESTUDIANTE_FUERA_DE_LISTA: "Un estudiante enviado no tiene matrícula vigente en la sección."
};
const plural = (n, singular, pluralForma)=>`${n} ${n === 1 ? singular : pluralForma}`;
const mensajeAsistenciaGuardada = (presentes, tardanzas, faltas)=>`Asistencia guardada: ${plural(presentes, "presente", "presentes")}, ${plural(tardanzas, "tardanza", "tardanzas")}, ${plural(faltas, "falta", "faltas")}.`;

//# sourceMappingURL=asistencia-clase.constants.js.map