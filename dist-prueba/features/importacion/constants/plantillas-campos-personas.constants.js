/** Valores de las listas desplegables de las plantillas: son exactamente los que acepta el sistema. */ "use strict";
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
    get CAMPOS_APODERADO () {
        return CAMPOS_APODERADO;
    },
    get CAMPOS_DOCENTE () {
        return CAMPOS_DOCENTE;
    },
    get CAMPOS_DOCENTE_FICHA () {
        return CAMPOS_DOCENTE_FICHA;
    },
    get CAMPOS_ESTUDIANTE () {
        return CAMPOS_ESTUDIANTE;
    },
    get CAMPOS_ESTUDIANTE_FICHA () {
        return CAMPOS_ESTUDIANTE_FICHA;
    },
    get CAMPOS_PERSONA () {
        return CAMPOS_PERSONA;
    },
    get LISTAS_PLANTILLA () {
        return LISTAS_PLANTILLA;
    }
});
const LISTAS_PLANTILLA = {
    tipoDocumento: [
        "dni",
        "carne_extranjeria",
        "pasaporte",
        "partida_nacimiento"
    ],
    sexo: [
        "M",
        "F"
    ],
    tipoContrato: [
        "nombrado",
        "contratado",
        "destacado",
        "encargado",
        "practicante"
    ],
    jornada: [
        "20",
        "24",
        "30",
        "40"
    ],
    parentesco: [
        "padre",
        "madre",
        "abuelo",
        "abuela",
        "hermano",
        "hermana",
        "tio",
        "tia",
        "tutor_legal",
        "otro"
    ],
    siNo: [
        "SI",
        "NO"
    ],
    tipoMatricula: [
        "nuevo",
        "continuador",
        "traslado"
    ],
    diaSemana: [
        "Lunes",
        "Martes",
        "Miércoles",
        "Jueves",
        "Viernes"
    ],
    tipoBloque: [
        "clase",
        "receso"
    ]
};
const tipoDocumento = {
    key: "tipoDocumento",
    header: "Tipo de documento",
    ancho: 20,
    requerido: true,
    tipo: "lista",
    lista: "tipoDocumento",
    ayuda: "Elija de la lista.",
    ejemplo: "dni"
};
const CAMPOS_PERSONA = [
    tipoDocumento,
    {
        key: "numeroDocumento",
        header: "Número de documento",
        ancho: 20,
        requerido: true,
        tipo: "texto",
        ayuda: "DNI: exactamente 8 dígitos.",
        ejemplo: "71234567"
    },
    {
        key: "apellidoPaterno",
        header: "Apellido paterno",
        ancho: 20,
        requerido: true,
        tipo: "texto",
        ayuda: "",
        ejemplo: "García"
    },
    {
        key: "apellidoMaterno",
        header: "Apellido materno",
        ancho: 20,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Pérez"
    },
    {
        key: "nombres",
        header: "Nombres",
        ancho: 25,
        requerido: true,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Juan Carlos"
    },
    {
        key: "sexo",
        header: "Sexo",
        ancho: 10,
        requerido: true,
        tipo: "lista",
        lista: "sexo",
        ayuda: "M o F.",
        ejemplo: "M"
    },
    {
        key: "fechaNacimiento",
        header: "Fecha de nacimiento",
        ancho: 20,
        requerido: false,
        tipo: "fecha",
        ayuda: "Fecha en formato día/mes/año. No puede ser futura.",
        ejemplo: "1990-05-15"
    },
    {
        key: "celular",
        header: "Celular",
        ancho: 16,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "987654321"
    },
    {
        key: "correo",
        header: "Correo electrónico",
        ancho: 28,
        requerido: false,
        tipo: "texto",
        ayuda: "No puede repetirse con otra persona.",
        ejemplo: "juan.garcia@ejemplo.com"
    },
    {
        key: "direccion",
        header: "Dirección",
        ancho: 30,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Jr. Lima 123"
    },
    {
        key: "distrito",
        header: "Distrito",
        ancho: 20,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Lircay"
    }
];
const fechaIngreso = {
    key: "fechaIngreso",
    header: "Fecha de ingreso",
    ancho: 18,
    requerido: true,
    tipo: "fecha",
    ayuda: "Fecha en formato día/mes/año.",
    ejemplo: "2027-03-01"
};
const CAMPOS_ESTUDIANTE = [
    {
        key: "codigoSiagie",
        header: "Código SIAGIE",
        ancho: 18,
        requerido: true,
        tipo: "texto",
        ayuda: "Único por estudiante.",
        ejemplo: "2026-0001"
    },
    {
        ...fechaIngreso,
        ejemplo: "2026-03-01"
    }
];
const CAMPOS_ESTUDIANTE_FICHA = [
    {
        key: "lenguaMaterna",
        header: "Lengua materna",
        ancho: 18,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Castellano"
    },
    {
        key: "religion",
        header: "Religión",
        ancho: 16,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Católica"
    },
    {
        key: "tieneDiscapacidad",
        header: "¿Tiene discapacidad?",
        ancho: 18,
        requerido: false,
        tipo: "lista",
        lista: "siNo",
        ayuda: "SI o NO. Si no indica nada se toma NO.",
        ejemplo: "NO"
    },
    {
        key: "detalleDiscapacidad",
        header: "Detalle de la discapacidad",
        ancho: 28,
        requerido: false,
        tipo: "texto",
        ayuda: "Solo si respondió SI en «¿Tiene discapacidad?».",
        ejemplo: ""
    }
];
const CAMPOS_DOCENTE = [
    {
        key: "codigoDocente",
        header: "Código de docente",
        ancho: 20,
        requerido: false,
        tipo: "texto",
        ayuda: "Opcional. Si se deja vacío, el sistema genera uno (ej. 20261124000001).",
        ejemplo: "20261124000001"
    },
    {
        key: "tipoContrato",
        header: "Tipo de contrato",
        ancho: 18,
        requerido: true,
        tipo: "lista",
        lista: "tipoContrato",
        ayuda: "Elija de la lista.",
        ejemplo: "nombrado"
    },
    {
        key: "jornada",
        header: "Jornada en horas",
        ancho: 16,
        requerido: true,
        tipo: "lista",
        lista: "jornada",
        ayuda: "20, 24, 30 o 40.",
        ejemplo: "30"
    },
    fechaIngreso
];
const CAMPOS_DOCENTE_FICHA = [
    {
        key: "especialidad",
        header: "Especialidad",
        ancho: 24,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Matemática"
    },
    {
        key: "tituloProfesional",
        header: "Título profesional",
        ancho: 28,
        requerido: false,
        tipo: "texto",
        ayuda: "",
        ejemplo: "Licenciado en Educación"
    }
];
const CAMPOS_APODERADO = [
    {
        key: "codigoSiagieEstudiante",
        header: "Código SIAGIE del estudiante",
        ancho: 26,
        requerido: true,
        tipo: "texto",
        ayuda: "El estudiante ya debe estar registrado.",
        ejemplo: "2026-0001"
    },
    {
        key: "parentesco",
        header: "Parentesco",
        ancho: 16,
        requerido: true,
        tipo: "lista",
        lista: "parentesco",
        ayuda: "Elija de la lista.",
        ejemplo: "madre"
    },
    {
        key: "esPrincipal",
        header: "¿Es apoderado principal?",
        ancho: 22,
        requerido: false,
        tipo: "lista",
        lista: "siNo",
        ayuda: "SI o NO. Solo puede haber uno principal por estudiante en el archivo.",
        ejemplo: "SI"
    }
];

//# sourceMappingURL=plantillas-campos-personas.constants.js.map