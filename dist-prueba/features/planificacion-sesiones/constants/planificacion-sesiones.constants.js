/** RF-024 V1: planificación de la sesión de aprendizaje. */ "use strict";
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
    get CODIGO_LISTA_COTEJO () {
        return CODIGO_LISTA_COTEJO;
    },
    get ESTADOS_PLANIFICACION () {
        return ESTADOS_PLANIFICACION;
    },
    get GRADO_MAXIMO () {
        return GRADO_MAXIMO;
    },
    get GRADO_MINIMO () {
        return GRADO_MINIMO;
    },
    get MENSAJES_PLANIFICACION () {
        return MENSAJES_PLANIFICACION;
    },
    get MOMENTOS () {
        return MOMENTOS;
    },
    get ROLES_SUPERVISION_PLANIFICACION () {
        return ROLES_SUPERVISION_PLANIFICACION;
    },
    get ROL_ADMINISTRADOR () {
        return ROL_ADMINISTRADOR;
    },
    get TABLA_DE_NIVEL () {
        return TABLA_DE_NIVEL;
    },
    get TIPOS_OPCION_CATALOGO () {
        return TIPOS_OPCION_CATALOGO;
    }
});
const ESTADOS_PLANIFICACION = [
    "borrador",
    "lista",
    "ejecutada"
];
const MOMENTOS = [
    "inicio",
    "desarrollo",
    "cierre"
];
const TIPOS_OPCION_CATALOGO = [
    "nivel_logro",
    "instrumento_evaluacion",
    "momento_didactico",
    "tipo_material",
    "referencia"
];
const CODIGO_LISTA_COTEJO = "lista_de_cotejo";
const ROL_ADMINISTRADOR = "Administrador";
const ROLES_SUPERVISION_PLANIFICACION = [
    "Director",
    "Subdirector"
];
const GRADO_MINIMO = 1;
const GRADO_MAXIMO = 5;
const MENSAJES_PLANIFICACION = {
    GUARDADA: "Planificación guardada como borrador.",
    WORD_SOLO_LISTA: "Publique la sesión para descargarla en Word.",
    LISTA: "Sesión publicada para seguimiento. La dirección ya puede revisarla.",
    NO_ENCONTRADA: "La planificación no existe.",
    BLOQUE_NO_ENCONTRADO: "El bloque del horario no existe o no es suyo.",
    OTRO_DOCENTE: "Esta sesión está asignada a otro docente.",
    NO_ES_DOCENTE: "Su usuario no corresponde a un docente activo.",
    YA_EJECUTADA: "La sesión ya se firmó. La planificación no se puede modificar.",
    SESION_TERMINADA: "La sesión ya terminó. La planificación ya no se puede modificar.",
    BIMESTRE_CERRADO: "El bimestre está cerrado. La planificación ya no se puede modificar.",
    FECHA_SIN_BIMESTRE: "La fecha no cae dentro de un bimestre del año lectivo.",
    DIA_NO_COINCIDE: "La fecha no corresponde al día de la semana de ese bloque del horario.",
    FALTA_EVALUACION: "Para publicarla escriba los criterios y elija el instrumento.",
    FALTA_COMPETENCIA: "Complete el propósito, al menos una competencia con su desempeño y los tres momentos didácticos.",
    COMPETENCIA_NO_ENCONTRADA: "Una de las competencias elegidas no existe en el catálogo.",
    AREA_NO_ENCONTRADA: "El área curricular no existe.",
    COMPETENCIA_OTRA_AREA: "Una competencia elegida no pertenece al área del curso.",
    DESEMPENO_NO_ENCONTRADO: "Uno de los desempeños elegidos no existe en el catálogo.",
    MOMENTOS_REPETIDOS: "Cada momento (inicio, desarrollo, cierre) solo puede aparecer una vez.",
    SECCION_NO_VALIDA: "Solo puede agregar otras secciones suyas del mismo curso y grado.",
    COPIA_SIN_DESTINOS: "Indique al menos un destino para la copia.",
    COPIA_OTRA_AREA: "Solo se puede copiar a bloques de la misma área curricular.",
    COPIA_HECHA: (n)=>`Planificación copiada a ${n} ${n === 1 ? "bloque" : "bloques"}.`,
    COMENTARIO_ENVIADO: "Comentario enviado al docente.",
    HORAS_REGISTRADAS: "Horas reales registradas.",
    SUPERVISOR_NO_EDITA: "El supervisor solo puede ver, comentar y registrar las horas reales.",
    SESION_NO_ENCONTRADA: "La sesión no existe.",
    HORAS_INVALIDAS: "La hora de fin debe ser posterior a la de inicio.",
    HORAS_FALTAN: "Indique la hora de inicio y de fin en que estuvo en el aula.",
    DESEMPENO_CATALOGO_NO_ENCONTRADO: "El desempeño del catálogo no existe.",
    tiemposNoCuadran: (suma, bloque)=>`Los tiempos de Inicio, Desarrollo y Cierre suman ${suma} min; el bloque dura ${bloque}.`
};
const TABLA_DE_NIVEL = {
    competencia: "competencias_curriculares",
    capacidad: "capacidades_curriculares",
    enfoque: "enfoques_transversales",
    valor: "enfoques_valores"
};

//# sourceMappingURL=planificacion-sesiones.constants.js.map