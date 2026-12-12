/**
 * Constantes y mensajes de dominio para el módulo de carga académica (RF-008 HU2).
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
    get MENSAJES_CARGA_ACADEMICA () {
        return MENSAJES_CARGA_ACADEMICA;
    },
    get MINUTOS_HORA_PEDAGOGICA_DEFAULT () {
        return MINUTOS_HORA_PEDAGOGICA_DEFAULT;
    },
    get TABLA_CURSOS_SECCION () {
        return TABLA_CURSOS_SECCION;
    }
});
const MENSAJES_CARGA_ACADEMICA = {
    DOCENTE_INACTIVO: "Solo se pueden asignar docentes activos.",
    SECCION_CERRADA: "La sección está cerrada y solo admite consulta.",
    CURSO_SECCION_NO_ENCONTRADO: "Curso de la sección no encontrado.",
    DOCENTE_NO_ENCONTRADO: "Docente no encontrado.",
    ANIO_CERRADO: "No se pueden realizar cambios en un año escolar cerrado."
};
const TABLA_CURSOS_SECCION = "cursos_seccion";
const MINUTOS_HORA_PEDAGOGICA_DEFAULT = 45;

//# sourceMappingURL=carga-academica.constants.js.map