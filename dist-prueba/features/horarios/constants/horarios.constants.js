/**
 * Constantes y mensajes de dominio para el módulo de horarios (RF-008).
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
    get DIAS_SEMANA_CLASE () {
        return DIAS_SEMANA_CLASE;
    },
    get DIAS_SEMANA_MAP () {
        return DIAS_SEMANA_MAP;
    },
    get MENSAJES_HORARIOS () {
        return MENSAJES_HORARIOS;
    },
    get REGEX_HORA_HH_MM () {
        return REGEX_HORA_HH_MM;
    },
    get TABLA_HORARIOS () {
        return TABLA_HORARIOS;
    },
    get VARIABLES_JORNADA () {
        return VARIABLES_JORNADA;
    },
    get VARIABLE_MINUTOS_HORA_PEDAGOGICA () {
        return VARIABLE_MINUTOS_HORA_PEDAGOGICA;
    }
});
const TABLA_HORARIOS = "horarios";
const VARIABLES_JORNADA = {
    MINUTOS_HORA_PEDAGOGICA: "jornada.minutos_hora_pedagogica",
    HORAS_PEDAGOGICAS_DIA: "jornada.horas_pedagogicas_dia",
    RECREO_DESPUES_DE_HORA: "jornada.recreo_despues_de_hora",
    MINUTOS_RECREO: "jornada.minutos_recreo"
};
const VARIABLE_MINUTOS_HORA_PEDAGOGICA = VARIABLES_JORNADA.MINUTOS_HORA_PEDAGOGICA;
const MENSAJES_HORARIOS = {
    FIN_DEBE_SER_POSTERIOR: "La hora de fin debe ser posterior a la hora de inicio.",
    BLOQUES_SUPERPUESTOS: "El bloque se cruza con otro bloque de la sección.",
    SECCION_NO_ENCONTRADA: "Sección no encontrada.",
    BLOQUE_NO_ENCONTRADO: "Bloque de horario no encontrado.",
    SECCION_CERRADA: "La sección está cerrada y solo admite consulta.",
    ANIO_CERRADO: "No se pueden realizar cambios en un año lectivo cerrado.",
    ELIMINAR_CON_SESIONES: "No se puede eliminar un bloque que ya tiene sesiones de clase.",
    HORARIO_GUARDADO_VIGENCIA: "El horario se guardó. Los cambios rigen desde mañana.",
    CLASE_REQUIERE_CURSO: "Un bloque de clase requiere un curso asignado.",
    COPIA_DISTINTO_GRADO: "Solo se pueden copiar horarios entre secciones del mismo grado.",
    COPIA_DESTINO_CON_BLOQUES: "La sección destino ya cuenta con bloques de horario registrados.",
    FORMATO_HORA_INVALIDO: "El formato de horaEntrada debe ser HH:mm."
};
const DIAS_SEMANA_MAP = {
    1: "lunes",
    2: "martes",
    3: "miércoles",
    4: "jueves",
    5: "viernes"
};
const DIAS_SEMANA_CLASE = [
    1,
    2,
    3,
    4,
    5
];
const REGEX_HORA_HH_MM = /^([01]\d|2[0-3]):[0-5]\d$/;

//# sourceMappingURL=horarios.constants.js.map