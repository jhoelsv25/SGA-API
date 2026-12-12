/**
 * Constantes y mensajes de dominio para el módulo de secciones (RF-008 HU1).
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
    get ESTADOS_SECCION () {
        return ESTADOS_SECCION;
    },
    get MENSAJES_SECCIONES () {
        return MENSAJES_SECCIONES;
    },
    get TABLA_SECCIONES () {
        return TABLA_SECCIONES;
    }
});
const MENSAJES_SECCIONES = {
    VACANTES_INVALIDAS: "Las vacantes deben ser mayores que 0.",
    TUTOR_DOCENTE_INACTIVO: "Solo se pueden asignar docentes activos.",
    TUTOR_OCUPADO: "Este docente ya es tutor de otra sección en este año.",
    SECCION_CON_MATRICULADOS: "No se puede cerrar una sección con estudiantes matriculados.",
    SECCION_CERRADA: "La sección está cerrada y solo admite consulta.",
    SECCION_NO_ENCONTRADA: "Sección no encontrada.",
    ANIO_CERRADO: "No se pueden realizar cambios en un año escolar cerrado."
};
const TABLA_SECCIONES = "secciones";
const ESTADOS_SECCION = [
    "activa",
    "cerrada"
];

//# sourceMappingURL=secciones.constants.js.map