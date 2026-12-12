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
    get LIMITE_REPORTE_MAXIMO () {
        return LIMITE_REPORTE_MAXIMO;
    },
    get LIMITE_REPORTE_POR_DEFECTO () {
        return LIMITE_REPORTE_POR_DEFECTO;
    },
    get MENSAJES_MARCACION () {
        return MENSAJES_MARCACION;
    },
    get ORIGENES_MARCACION () {
        return ORIGENES_MARCACION;
    },
    get PROPOSITO_EQUIPO_MARCACION () {
        return PROPOSITO_EQUIPO_MARCACION;
    },
    get RESULTADOS_MARCACION () {
        return RESULTADOS_MARCACION;
    },
    get TIPOS_MARCACION () {
        return TIPOS_MARCACION;
    },
    get TIPOS_PERSONA_MARCACION () {
        return TIPOS_PERSONA_MARCACION;
    },
    get VARIABLE_ESTUDIANTE_REQUIERE_PIN () {
        return VARIABLE_ESTUDIANTE_REQUIERE_PIN;
    },
    get VARIABLE_HORARIO_POR_CLASES () {
        return VARIABLE_HORARIO_POR_CLASES;
    },
    get VARIABLE_MINUTOS_ENTRE_VIAS () {
        return VARIABLE_MINUTOS_ENTRE_VIAS;
    },
    get VARIABLE_SEGUNDOS_DOBLE_LECTURA () {
        return VARIABLE_SEGUNDOS_DOBLE_LECTURA;
    },
    get mensajeEntrada () {
        return mensajeEntrada;
    },
    get mensajeSalida () {
        return mensajeSalida;
    },
    get mensajeTardanza () {
        return mensajeTardanza;
    },
    get mensajeYaMarcoEntrada () {
        return mensajeYaMarcoEntrada;
    },
    get mensajeYaMarcoReciente () {
        return mensajeYaMarcoReciente;
    }
});
const TIPOS_MARCACION = [
    "entrada",
    "salida"
];
const RESULTADOS_MARCACION = [
    "puntual",
    "tardanza",
    "salida_anticipada",
    "fuera_de_turno"
];
const ORIGENES_MARCACION = [
    "kiosko",
    "intranet",
    "manual",
    "biometrico"
];
const TIPOS_PERSONA_MARCACION = [
    "estudiantes",
    "docentes",
    "administrativos"
];
const PROPOSITO_EQUIPO_MARCACION = "marcacion";
const LIMITE_REPORTE_POR_DEFECTO = 50;
const LIMITE_REPORTE_MAXIMO = 200;
const VARIABLE_HORARIO_POR_CLASES = {
    codigo: "asistencia.docente_horario_segun_clases"
};
const VARIABLE_MINUTOS_ENTRE_VIAS = {
    codigo: "marcacion.minutos_duplicado_entre_vias",
    porDefecto: 30
};
const VARIABLE_SEGUNDOS_DOBLE_LECTURA = {
    codigo: "marcacion.segundos_doble_lectura_kiosko",
    porDefecto: 60
};
const VARIABLE_ESTUDIANTE_REQUIERE_PIN = {
    codigo: "marcacion.estudiante_requiere_pin",
    porDefecto: "false"
};
const MENSAJES_MARCACION = {
    INGRESE_PIN: "Ingrese su PIN.",
    DNI_O_CODIGO_INCORRECTO: "DNI o código de estudiante incorrecto.",
    CODIGO_O_PIN_INCORRECTO: "Código o PIN incorrecto.",
    CODIGO_O_VERIFICACION_INCORRECTOS: "Código o verificación incorrectos.",
    CODIGO_DE_MARCADO_INCORRECTO: "Código incorrecto.",
    USE_CODIGO_Y_VERIFICACION: "El personal marca con su código y verificación. Si no los tiene, acérquese a Soporte TI.",
    CREDENCIAL_INACTIVA: "Su credencial no está activa. Acérquese a secretaría.",
    EQUIPO_EQUIVOCADO: "Este kiosko no es para su tipo de usuario.",
    SIN_MATRICULA: "No tiene matrícula vigente. Acérquese a secretaría.",
    FUERA_DE_HORARIO: "Marcación registrada fuera del horario permitido.",
    OBSERVACION_REQUERIDA: "Indique el motivo de la marcación manual.",
    EQUIPO_NO_AUTORIZADO: "Este equipo no está autorizado. Comuníquese con el área de TI.",
    EQUIPO_SIN_PROPOSITO: "Este equipo no está habilitado para marcación.",
    PERSONA_NO_ENCONTRADA: "La persona no existe o no puede marcar asistencia.",
    MARCACION_NO_ENCONTRADA: "La marcación no existe.",
    SOLO_ENTRADA_ESTUDIANTES: "Los estudiantes solo registran entrada.",
    SIN_TURNO: "No hay un turno configurado para este tipo de usuario.",
    MOTIVO_JUSTIFICACION_REQUERIDO: "Indique el motivo de la justificación.",
    NO_JUSTIFICABLE: "Solo se puede justificar una tardanza o una salida anticipada.",
    YA_JUSTIFICADA: "Esta marcación ya está justificada.",
    HORA_INVALIDA: "La hora debe tener el formato HH:mm.",
    FECHA_FUTURA: "No se puede registrar una marcación en una fecha futura.",
    YA_MARCO_ENTRADA_Y_SALIDA: "Ya registró su entrada y su salida hoy.",
    YA_MARCO_SALIDA: "Ya registró su salida.",
    MARCA_INTERMEDIA: "No cuenta: ya hay una entrada anterior y una salida posterior.",
    SALIDA_ANTES_DE_ENTRADA: "La salida debe ser posterior a la entrada registrada.",
    ENTRADA_DESPUES_DE_SALIDA: "La entrada debe ser anterior a la salida registrada.",
    DUPLICADA_ENTRE_VIAS: "Ya existe una marcación de esta persona en esa franja, hecha por otra vía."
};
const mensajeYaMarcoReciente = (hora)=>`Ya tiene una marcación registrada a las ${hora}.`;
const mensajeEntrada = (nombre, hora)=>`Bienvenido(a), ${nombre}. Entrada registrada a las ${hora}.`;
const mensajeTardanza = (nombre, hora, minutos)=>`${nombre}, entrada registrada a las ${hora} con ${minutos} minutos de tardanza.`;
const mensajeSalida = (nombre, hora)=>`Hasta luego, ${nombre}. Salida registrada a las ${hora}.`;
const mensajeYaMarcoEntrada = (hora)=>`Ya registró su entrada hoy a las ${hora}.`;

//# sourceMappingURL=marcaciones.constants.js.map