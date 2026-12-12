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
    get CAMPOS_CARGA_ACADEMICA () {
        return CAMPOS_CARGA_ACADEMICA;
    },
    get CAMPOS_HORARIO () {
        return CAMPOS_HORARIO;
    },
    get CAMPOS_MATRICULA () {
        return CAMPOS_MATRICULA;
    }
});
const CAMPOS_MATRICULA = [
    {
        key: "codigoSiagie",
        header: "Código SIAGIE",
        ancho: 22,
        requerido: true,
        tipo: "texto",
        ayuda: "Código SIAGIE (o DNI) del estudiante ya registrado en el padrón.",
        ejemplo: "00000078360633"
    },
    {
        key: "grado",
        header: "Grado",
        ancho: 18,
        requerido: true,
        tipo: "texto",
        ayuda: "Número o nombre del grado (ej: 1, PRIMERO, 2, SEGUNDO...).",
        ejemplo: "PRIMERO"
    },
    {
        key: "seccion",
        header: "Sección",
        ancho: 14,
        requerido: true,
        tipo: "texto",
        ayuda: "Nombre exacto de la sección activa en el año escolar (ej: A, B, 2 AP).",
        ejemplo: "A"
    },
    {
        key: "tipoMatricula",
        header: "Tipo de matrícula",
        ancho: 18,
        requerido: false,
        tipo: "lista",
        lista: "tipoMatricula",
        ayuda: "nuevo, continuador o traslado. Si se deja vacío se usa continuador.",
        ejemplo: "continuador"
    },
    {
        key: "fechaMatricula",
        header: "Fecha de matrícula",
        ancho: 20,
        requerido: false,
        tipo: "fecha",
        ayuda: "Formato día/mes/año. Si se deja vacío usa la fecha de hoy.",
        ejemplo: "2026-03-02"
    },
    {
        key: "esRepitente",
        header: "¿Es repitente?",
        ancho: 16,
        requerido: false,
        tipo: "lista",
        lista: "siNo",
        ayuda: "SI o NO. Por defecto NO.",
        ejemplo: "NO"
    },
    {
        key: "colegioProcedencia",
        header: "Colegio de procedencia",
        ancho: 28,
        requerido: false,
        tipo: "texto",
        ayuda: "Obligatorio solo si el tipo de matrícula es traslado.",
        ejemplo: ""
    },
    {
        key: "observaciones",
        header: "Observaciones",
        ancho: 30,
        requerido: false,
        tipo: "texto",
        ayuda: "Notas adicionales opcionales.",
        ejemplo: ""
    }
];
const CAMPOS_CARGA_ACADEMICA = [
    {
        key: "grado",
        header: "Grado",
        ancho: 18,
        requerido: true,
        tipo: "texto",
        ayuda: "Número o nombre del grado (ej: 1, PRIMERO, 2.° Secundaria).",
        ejemplo: "1"
    },
    {
        key: "seccion",
        header: "Sección",
        ancho: 14,
        requerido: true,
        tipo: "texto",
        ayuda: "Nombre exacto de la sección activa en el año escolar (ej: A, AP, 2 AP).",
        ejemplo: "A"
    },
    {
        key: "curso",
        header: "Curso",
        ancho: 28,
        requerido: true,
        tipo: "texto",
        ayuda: "Nombre, código o abreviatura oficial del curso (ej: Matemática, COM, C Y T).",
        ejemplo: "Matemática"
    },
    {
        key: "docente",
        header: "Docente",
        ancho: 34,
        requerido: true,
        tipo: "texto",
        ayuda: "DNI, código docente o nombres y apellidos del docente activo.",
        ejemplo: "71234567"
    },
    {
        key: "horasSemanales",
        header: "Horas semanales",
        ancho: 18,
        requerido: false,
        tipo: "texto",
        ayuda: "Opcional. Si el curso no está en el plan de estudios del grado, lo agrega con estas horas.",
        ejemplo: "6"
    },
    {
        key: "esTutor",
        header: "¿Es tutor de sección?",
        ancho: 22,
        requerido: false,
        tipo: "lista",
        lista: "siNo",
        ayuda: "SI para asignar al docente como tutor de la sección. Por defecto NO.",
        ejemplo: "NO"
    }
];
const CAMPOS_HORARIO = [
    {
        key: "grado",
        header: "Grado",
        ancho: 18,
        requerido: true,
        tipo: "texto",
        ayuda: "Número o nombre del grado (ej: 1, PRIMERO, 2.° Secundaria).",
        ejemplo: "1"
    },
    {
        key: "seccion",
        header: "Sección",
        ancho: 14,
        requerido: true,
        tipo: "texto",
        ayuda: "Nombre exacto de la sección activa en el año escolar (ej: A, AP, 2 AP).",
        ejemplo: "A"
    },
    {
        key: "diaSemana",
        header: "Día de semana",
        ancho: 16,
        requerido: true,
        tipo: "lista",
        lista: "diaSemana",
        ayuda: "Lunes a Viernes (también acepta números 1 a 5).",
        ejemplo: "Lunes"
    },
    {
        key: "horaInicio",
        header: "Hora de inicio",
        ancho: 16,
        requerido: true,
        tipo: "texto",
        ayuda: "Hora en formato 24h HH:mm (ej: 08:00).",
        ejemplo: "08:00"
    },
    {
        key: "horaFin",
        header: "Hora de fin",
        ancho: 16,
        requerido: true,
        tipo: "texto",
        ayuda: "Hora en formato 24h HH:mm (ej: 09:30).",
        ejemplo: "09:30"
    },
    {
        key: "tipoBloque",
        header: "Tipo de bloque",
        ancho: 16,
        requerido: false,
        tipo: "lista",
        lista: "tipoBloque",
        ayuda: "clase o receso. Si se deja vacío se toma clase.",
        ejemplo: "clase"
    },
    {
        key: "curso",
        header: "Curso",
        ancho: 28,
        requerido: false,
        tipo: "texto",
        ayuda: "Obligatorio cuando el tipo de bloque es clase (ej: Matemática, COM, TUT.).",
        ejemplo: "Matemática"
    },
    {
        key: "aula",
        header: "Aula",
        ancho: 18,
        requerido: false,
        tipo: "texto",
        ayuda: "Ambiente o aula opcional del bloque.",
        ejemplo: "Aula 101"
    }
];

//# sourceMappingURL=plantillas-campos-academico.constants.js.map