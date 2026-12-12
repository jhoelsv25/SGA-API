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
    get DIRECTORIO_REPORTES_TEMP () {
        return DIRECTORIO_REPORTES_TEMP;
    },
    get ETIQUETA_TIPO_REPORTE () {
        return ETIQUETA_TIPO_REPORTE;
    },
    get JOB_GENERAR_REPORTE () {
        return JOB_GENERAR_REPORTE;
    },
    get ROLES_POR_TIPO_REPORTE () {
        return ROLES_POR_TIPO_REPORTE;
    },
    get TIPOS_REPORTE_COLA () {
        return TIPOS_REPORTE_COLA;
    },
    get TTL_ARCHIVO_REPORTE_MS () {
        return TTL_ARCHIVO_REPORTE_MS;
    }
});
const _path = require("path");
const TIPOS_REPORTE_COLA = [
    "matriculas",
    "marcaciones",
    "libretas",
    "asistencia-seccion",
    "asistencia-personal",
    "personas",
    "estudiantes",
    "docentes",
    "apoderados",
    "usuarios"
];
const ROLES_POR_TIPO_REPORTE = {
    matriculas: [
        "Administrador",
        "Secretaria",
        "Director",
        "Subdirector"
    ],
    marcaciones: [
        "Administrador",
        "Secretaria",
        "Director",
        "Subdirector",
        "Auxiliar"
    ],
    libretas: [
        "Administrador",
        "Secretaria",
        "Director",
        "Subdirector",
        "Docente"
    ],
    "asistencia-seccion": [
        "Administrador",
        "Secretaria",
        "Director",
        "Subdirector",
        "Auxiliar",
        "Docente"
    ],
    "asistencia-personal": [
        "Administrador",
        "Secretaria",
        "Director",
        "Subdirector",
        "Auxiliar"
    ],
    personas: [
        "Administrador",
        "Secretaria"
    ],
    estudiantes: [
        "Administrador",
        "Secretaria"
    ],
    docentes: [
        "Administrador",
        "Secretaria"
    ],
    apoderados: [
        "Administrador",
        "Secretaria"
    ],
    usuarios: [
        "Administrador"
    ]
};
const ETIQUETA_TIPO_REPORTE = {
    matriculas: "Nómina Oficial de Matrículas",
    marcaciones: "Marcaciones de Puerta",
    libretas: "Seguimiento de Libretas SIAGIE",
    "asistencia-seccion": "Asistencia Consolidada de Estudiantes",
    "asistencia-personal": "Asistencia Consolidada de Docentes y Personal",
    personas: "Padrón General de Personas",
    estudiantes: "Padrón de Estudiantes",
    docentes: "Padrón de Docentes",
    apoderados: "Padrón de Apoderados",
    usuarios: "Usuarios del Sistema"
};
const JOB_GENERAR_REPORTE = "generar-reporte-excel";
const TTL_ARCHIVO_REPORTE_MS = 2 * 60 * 60 * 1000; // 2 horas
const DIRECTORIO_REPORTES_TEMP = (0, _path.join)(process.cwd(), "uploads", "reportes-temp");

//# sourceMappingURL=reportes-cola.constants.js.map