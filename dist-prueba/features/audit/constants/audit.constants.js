"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MODULE_TABLES_MAP", {
    enumerable: true,
    get: function() {
        return MODULE_TABLES_MAP;
    }
});
const MODULE_TABLES_MAP = {
    seguridad: [
        "usuarios",
        "roles",
        "rol_menus",
        "bitacora",
        "sesiones_usuario"
    ],
    academico: [
        "cursos",
        "areas_curriculares",
        "secciones",
        "aulas",
        "horarios_seccion",
        "horas_pedagogicas"
    ],
    matricula: [
        "personas",
        "estudiantes",
        "apoderados",
        "docentes",
        "matriculas",
        "traslados",
        "responsables"
    ],
    asistencia: [
        "asistencias",
        "marcaciones_kiosko",
        "justificaciones"
    ],
    "seguimiento-docente": [
        "sesiones_clase",
        "temas_sesion",
        "evaluaciones",
        "calificaciones"
    ],
    libretas: [
        "libretas",
        "libretas_bimestrales",
        "meritos_academicos"
    ],
    "aula-virtual": [
        "unidades_didacticas",
        "tareas_virtuales",
        "entregas_tarea",
        "materiales"
    ],
    comunicacion: [
        "comunicados",
        "destinatarios_comunicado",
        "incidencias_convivencia"
    ],
    configuracion: [
        "institucion",
        "turnos",
        "anios_lectivos",
        "anios_academicos",
        "bimestres",
        "periodos_academicos",
        "calendario_eventos",
        "dispositivos_kiosko",
        "configuracion_sistema"
    ]
};

//# sourceMappingURL=audit.constants.js.map