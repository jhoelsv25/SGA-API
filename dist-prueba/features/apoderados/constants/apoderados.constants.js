/** Los valores están en la tabla del sistema `grado_instruccion` (RF-026). */ "use strict";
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
    get APODERADO_MESSAGES () {
        return APODERADO_MESSAGES;
    },
    get CARGO_APODERADO_DEFAULT () {
        return CARGO_APODERADO_DEFAULT;
    },
    get ROL_APODERADO_DEFAULT () {
        return ROL_APODERADO_DEFAULT;
    }
});
const APODERADO_MESSAGES = {
    SEGUNDO_PRINCIPAL: "El estudiante ya tiene un apoderado principal. Se cambiará al nuevo.",
    VINCULO_REPETIDO: "Este apoderado ya está vinculado al estudiante.",
    PERSONA_YA_APODERADO: "Esta persona ya está registrada como apoderado.",
    NOT_FOUND: "Apoderado no encontrado.",
    ESTUDIANTE_NOT_FOUND: "Estudiante no encontrado.",
    VINCULO_NOT_FOUND: "El vínculo familiar no existe.",
    ROL_NOT_FOUND: "No se encontró el rol Apoderado en el catálogo.",
    CARGO_NOT_FOUND: "No se encontró el cargo Apoderado(a) en el catálogo.",
    DELETED_SUCCESS: "Apoderado eliminado correctamente.",
    DESVINCULADO_SUCCESS: "Vínculo familiar retirado correctamente."
};
const CARGO_APODERADO_DEFAULT = "Apoderado(a)";
const ROL_APODERADO_DEFAULT = "Apoderado";

//# sourceMappingURL=apoderados.constants.js.map