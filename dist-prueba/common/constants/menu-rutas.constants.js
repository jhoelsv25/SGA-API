/**
 * RF-002 V3: rutas de opciones del menú que el servidor valida con @MenuAccess.
 * Deben coincidir con las rutas que crea el seed.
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
    get MENU_APODERADOS () {
        return MENU_APODERADOS;
    },
    get MENU_ASISTENCIA_CLASE () {
        return MENU_ASISTENCIA_CLASE;
    },
    get MENU_ASISTENCIA_SECCION () {
        return MENU_ASISTENCIA_SECCION;
    },
    get MENU_AULA_VIRTUAL () {
        return MENU_AULA_VIRTUAL;
    },
    get MENU_AUSENCIAS_DOCENTES () {
        return MENU_AUSENCIAS_DOCENTES;
    },
    get MENU_CALENDARIO () {
        return MENU_CALENDARIO;
    },
    get MENU_CATALOGO_CURRICULAR () {
        return MENU_CATALOGO_CURRICULAR;
    },
    get MENU_CONCILIACION () {
        return MENU_CONCILIACION;
    },
    get MENU_CONSOLIDADOS_DOCENTES () {
        return MENU_CONSOLIDADOS_DOCENTES;
    },
    get MENU_CORREGIR_DATOS_CRITICOS () {
        return MENU_CORREGIR_DATOS_CRITICOS;
    },
    get MENU_CURRICULO () {
        return MENU_CURRICULO;
    },
    get MENU_DOCENTES () {
        return MENU_DOCENTES;
    },
    get MENU_ESCRITORIO_BIOMETRICOS () {
        return MENU_ESCRITORIO_BIOMETRICOS;
    },
    get MENU_ESTUDIANTES () {
        return MENU_ESTUDIANTES;
    },
    get MENU_HORARIOS () {
        return MENU_HORARIOS;
    },
    get MENU_IMPORTAR_ASISTENCIA () {
        return MENU_IMPORTAR_ASISTENCIA;
    },
    get MENU_INDICADORES () {
        return MENU_INDICADORES;
    },
    get MENU_INFORME_HORAS_EFECTIVAS () {
        return MENU_INFORME_HORAS_EFECTIVAS;
    },
    get MENU_JUSTIFICACIONES_SESION () {
        return MENU_JUSTIFICACIONES_SESION;
    },
    get MENU_LIBRETAS () {
        return MENU_LIBRETAS;
    },
    get MENU_MARCACIONES_HOY () {
        return MENU_MARCACIONES_HOY;
    },
    get MENU_MARCACIONES_PENDIENTES () {
        return MENU_MARCACIONES_PENDIENTES;
    },
    get MENU_MARCACION_MANUAL () {
        return MENU_MARCACION_MANUAL;
    },
    get MENU_MATERIALES_BIMESTRE () {
        return MENU_MATERIALES_BIMESTRE;
    },
    get MENU_MATRICULAS () {
        return MENU_MATRICULAS;
    },
    get MENU_MIS_AUSENCIAS () {
        return MENU_MIS_AUSENCIAS;
    },
    get MENU_MIS_CALIFICACIONES () {
        return MENU_MIS_CALIFICACIONES;
    },
    get MENU_MIS_ESTUDIANTES () {
        return MENU_MIS_ESTUDIANTES;
    },
    get MENU_MIS_INDICADORES () {
        return MENU_MIS_INDICADORES;
    },
    get MENU_MIS_LIBRETAS () {
        return MENU_MIS_LIBRETAS;
    },
    get MENU_MIS_OBSERVACIONES () {
        return MENU_MIS_OBSERVACIONES;
    },
    get MENU_MIS_SESIONES () {
        return MENU_MIS_SESIONES;
    },
    get MENU_MI_ASISTENCIA () {
        return MENU_MI_ASISTENCIA;
    },
    get MENU_MI_CARNE () {
        return MENU_MI_CARNE;
    },
    get MENU_MI_HORARIO () {
        return MENU_MI_HORARIO;
    },
    get MENU_MI_SEGUIMIENTO () {
        return MENU_MI_SEGUIMIENTO;
    },
    get MENU_OBSERVACIONES_AULA () {
        return MENU_OBSERVACIONES_AULA;
    },
    get MENU_PENDIENTES_SEGUIMIENTO () {
        return MENU_PENDIENTES_SEGUIMIENTO;
    },
    get MENU_PERSONAS () {
        return MENU_PERSONAS;
    },
    get MENU_PLANIFICACION_SESIONES () {
        return MENU_PLANIFICACION_SESIONES;
    },
    get MENU_REPORTES () {
        return MENU_REPORTES;
    },
    get MENU_SECCIONES () {
        return MENU_SECCIONES;
    },
    get MENU_SESIONES_HOY () {
        return MENU_SESIONES_HOY;
    },
    get MENU_SOLICITUDES_CAMBIO_FECHA () {
        return MENU_SOLICITUDES_CAMBIO_FECHA;
    }
});
const MENU_CORREGIR_DATOS_CRITICOS = "/personas/corregir-datos-criticos";
const MENU_CALENDARIO = "/admin/calendario";
const MENU_SECCIONES = "/admin/secciones";
const MENU_HORARIOS = "/admin/horarios";
const MENU_MI_HORARIO = "/admin/mi-horario";
const MENU_MARCACIONES_HOY = "/admin/marcaciones-hoy";
const MENU_MARCACION_MANUAL = "/admin/marcacion-manual";
const MENU_ASISTENCIA_CLASE = "/admin/asistencia";
const MENU_ASISTENCIA_SECCION = "/admin/asistencia-seccion";
const MENU_MI_ASISTENCIA = "/admin/mi-asistencia";
const MENU_MI_CARNE = "/admin/mi-carne";
const MENU_MARCACIONES_PENDIENTES = "/admin/marcaciones-pendientes";
const MENU_IMPORTAR_ASISTENCIA = "/admin/importar-asistencia";
const MENU_CONCILIACION = "/admin/conciliacion-marcaciones";
const MENU_SESIONES_HOY = "/admin/sesiones-hoy";
const MENU_JUSTIFICACIONES_SESION = "/admin/justificaciones-sesion";
const MENU_MIS_SESIONES = "/admin/mis-sesiones";
const MENU_OBSERVACIONES_AULA = "/admin/observaciones-aula";
const MENU_MIS_OBSERVACIONES = "/admin/mis-observaciones";
const MENU_AULA_VIRTUAL = "/admin/aula-virtual";
const MENU_MIS_ESTUDIANTES = "/admin/mis-estudiantes";
const MENU_MIS_CALIFICACIONES = "/admin/mis-calificaciones";
const MENU_SOLICITUDES_CAMBIO_FECHA = "/admin/solicitudes-cambio-fecha";
const MENU_MATERIALES_BIMESTRE = "/admin/materiales-bimestre";
const MENU_LIBRETAS = "/admin/libretas";
const MENU_MIS_LIBRETAS = "/admin/mis-libretas";
const MENU_AUSENCIAS_DOCENTES = "/admin/ausencias-docentes";
const MENU_MIS_AUSENCIAS = "/admin/mis-ausencias";
const MENU_CONSOLIDADOS_DOCENTES = "/admin/consolidados-docentes";
const MENU_MI_SEGUIMIENTO = "/admin/mi-seguimiento";
const MENU_PENDIENTES_SEGUIMIENTO = "/admin/pendientes-seguimiento";
const MENU_INFORME_HORAS_EFECTIVAS = "/admin/informe-horas-efectivas";
const MENU_INDICADORES = "/admin/indicadores";
const MENU_MIS_INDICADORES = "/admin/mis-indicadores";
const MENU_ESCRITORIO_BIOMETRICOS = "/biometricos";
const MENU_PERSONAS = "/admin/personas";
const MENU_DOCENTES = "/admin/docentes";
const MENU_ESTUDIANTES = "/admin/estudiantes";
const MENU_APODERADOS = "/admin/apoderados";
const MENU_MATRICULAS = "/admin/enrollment";
const MENU_CURRICULO = "/admin/curriculum";
const MENU_REPORTES = "/admin/reportes";
const MENU_PLANIFICACION_SESIONES = "/admin/planificacion-sesiones";
const MENU_CATALOGO_CURRICULAR = "/admin/catalogo-curricular";

//# sourceMappingURL=menu-rutas.constants.js.map