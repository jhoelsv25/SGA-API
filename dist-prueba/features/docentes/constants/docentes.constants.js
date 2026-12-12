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
    get CARGO_DOCENTE_DEFAULT () {
        return CARGO_DOCENTE_DEFAULT;
    },
    get DOCENTE_MESSAGES () {
        return DOCENTE_MESSAGES;
    },
    get ESTADOS_DOCENTE () {
        return ESTADOS_DOCENTE;
    },
    get JORNADAS_HORAS () {
        return JORNADAS_HORAS;
    },
    get ROL_DOCENTE_DEFAULT () {
        return ROL_DOCENTE_DEFAULT;
    },
    get TIPOS_CONTRATO () {
        return TIPOS_CONTRATO;
    }
});
const TIPOS_CONTRATO = [
    "nombrado",
    "contratado",
    "destacado",
    "encargado",
    "practicante"
];
const JORNADAS_HORAS = [
    20,
    24,
    30,
    40
];
const ESTADOS_DOCENTE = [
    "activo",
    "licencia",
    "cesado"
];
const DOCENTE_MESSAGES = {
    CODIGO_DUPLICADO: "Ya existe un docente con ese código.",
    PERSONA_YA_DOCENTE: "Esta persona ya está registrada como docente.",
    PERSONA_YA_ESTUDIANTE: "Esta persona ya está registrada como estudiante; una persona solo puede tener una ficha (docente o estudiante).",
    PERSONA_DOCENTE_CESADO: "Esta persona tiene una ficha de docente cesada. Reactive esa ficha en lugar de crear una nueva.",
    FECHA_CESE_INVALIDA: "La fecha de cese debe ser posterior a la fecha de ingreso.",
    NOT_FOUND: "Docente no encontrado.",
    ALREADY_CESADO: "El docente ya se encuentra en estado cesado.",
    DNI_INVALIDO: "El DNI debe tener 8 dígitos.",
    CARGO_NOT_FOUND: "No se encontró el cargo docente en el catálogo.",
    ROL_NOT_FOUND: "No se encontró el rol Docente en el catálogo.",
    CESADO_SUCCESS: "El docente fue cesado correctamente.",
    DELETED_SUCCESS: "Docente eliminado correctamente."
};
const CARGO_DOCENTE_DEFAULT = "Docente de aula";
const ROL_DOCENTE_DEFAULT = "Docente";

//# sourceMappingURL=docentes.constants.js.map