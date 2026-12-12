/** Variables de sistema (RF-022). Los valores por defecto se confirman con el colegio (P-42). */ "use strict";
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
    get MAX_HORAS_PROGRAMACION () {
        return MAX_HORAS_PROGRAMACION;
    },
    get MENSAJES_BIOMETRICO () {
        return MENSAJES_BIOMETRICO;
    },
    get VARIABLES_BIOMETRICO () {
        return VARIABLES_BIOMETRICO;
    }
});
const VARIABLES_BIOMETRICO = {
    MINUTOS_ANTIRREBOTE: {
        codigo: "biometrico.minutos_antirrebote",
        porDefecto: 5
    }
};
const MENSAJES_BIOMETRICO = {
    CODIGO_ASIGNADO: (nombre)=>`Código biométrico asignado a ${nombre}.`,
    CODIGO_QUITADO: (nombre)=>`Código biométrico quitado a ${nombre}.`,
    CODIGO_REPETIDO: "Ese código biométrico ya pertenece a otra persona.",
    CODIGO_INVALIDO: "El código biométrico solo admite letras y números (máximo 20).",
    PERSONA_NO_ENCONTRADA: "La persona no existe.",
    HORA_INVALIDA: "La hora debe tener el formato HH:mm (por ejemplo 07:30).",
    DIAS_INVALIDOS: "Los días van de 1 (lunes) a 7 (domingo), separados por comas.",
    HORA_REPETIDA: (hora)=>`La hora ${hora} está repetida.`,
    PROGRAMACION_GUARDADA: "Programación guardada. En el equipo del reloj, pulse «Crear y sincronizar tareas programadas»."
};
const MAX_HORAS_PROGRAMACION = 24;

//# sourceMappingURL=biometrico.constants.js.map