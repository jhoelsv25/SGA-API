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
    get CARGO_ESTUDIANTE_DEFAULT () {
        return CARGO_ESTUDIANTE_DEFAULT;
    },
    get ESTADOS_ESTUDIANTE () {
        return ESTADOS_ESTUDIANTE;
    },
    get ESTUDIANTE_MESSAGES () {
        return ESTUDIANTE_MESSAGES;
    },
    get ROL_ESTUDIANTE_DEFAULT () {
        return ROL_ESTUDIANTE_DEFAULT;
    }
});
const ESTADOS_ESTUDIANTE = [
    "activo",
    "retirado",
    "trasladado",
    "egresado"
];
const ESTUDIANTE_MESSAGES = {
    CODIGO_DUPLICADO: "Ya existe un estudiante con ese código SIAGIE.",
    PERSONA_YA_ESTUDIANTE: "Esta persona ya está registrada como estudiante.",
    PERSONA_ESTUDIANTE_DE_BAJA: "Esta persona tiene una ficha de estudiante dada de baja. Reactive esa ficha en lugar de crear una nueva.",
    PERSONA_YA_DOCENTE: "Esta persona ya está registrada como docente; una persona solo puede tener una ficha (docente o estudiante).",
    DISCAPACIDAD_DETALLE_INVALIDO: "Indique el detalle solo si el estudiante tiene discapacidad.",
    FECHA_NACIMIENTO_FUTURA: "La fecha de nacimiento no puede ser futura.",
    NOT_FOUND: "Estudiante no encontrado.",
    ROL_NOT_FOUND: "No se encontró el rol Estudiante en el catálogo.",
    CARGO_NOT_FOUND: "No se encontró el cargo Estudiante en el catálogo.",
    DELETED_SUCCESS: "Estudiante eliminado correctamente."
};
const CARGO_ESTUDIANTE_DEFAULT = "Estudiante";
const ROL_ESTUDIANTE_DEFAULT = "Estudiante";

//# sourceMappingURL=estudiantes.constants.js.map