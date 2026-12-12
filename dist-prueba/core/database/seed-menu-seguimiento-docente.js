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
    get MENUS_SEGUIMIENTO_DOCENTE () {
        return MENUS_SEGUIMIENTO_DOCENTE;
    },
    get rolesDeOpcion () {
        return rolesDeOpcion;
    }
});
const _constants = require("../../common/constants");
const DIRECCION = [
    "Director",
    "Subdirector"
];
const MENUS_SEGUIMIENTO_DOCENTE = [
    {
        nombre: "Seguimiento de sesiones",
        ruta: _constants.MENU_SESIONES_HOY,
        icono: "Clock01Icon",
        orden: 1,
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Justificaciones de sesiones",
        ruta: _constants.MENU_JUSTIFICACIONES_SESION,
        icono: "CheckmarkCircle02Icon",
        orden: 2,
        // RF-002 V5, RF-011 V3: el Director la ve (consulta); solo el Subdirector aprueba o rechaza.
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Mis sesiones",
        ruta: _constants.MENU_MIS_SESIONES,
        icono: "BookOpen01Icon",
        orden: 3,
        roles: [
            "Docente"
        ],
        habilitada: true
    },
    {
        nombre: "Ausencias docentes",
        ruta: _constants.MENU_AUSENCIAS_DOCENTES,
        icono: "UserGroupIcon",
        orden: 4,
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Mis ausencias",
        ruta: _constants.MENU_MIS_AUSENCIAS,
        icono: "Task01Icon",
        orden: 5,
        roles: [
            "Docente"
        ],
        habilitada: true
    },
    {
        nombre: "Consolidados docentes",
        ruta: _constants.MENU_CONSOLIDADOS_DOCENTES,
        icono: "ChartBarLineIcon",
        orden: 6,
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Mi seguimiento",
        ruta: _constants.MENU_MI_SEGUIMIENTO,
        icono: "File02Icon",
        orden: 7,
        roles: [
            "Docente"
        ],
        habilitada: true
    },
    {
        nombre: "Pendientes de seguimiento",
        ruta: _constants.MENU_PENDIENTES_SEGUIMIENTO,
        icono: "Task01Icon",
        orden: 8,
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Informe mensual de horas efectivas",
        ruta: _constants.MENU_INFORME_HORAS_EFECTIVAS,
        icono: "File02Icon",
        orden: 9,
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Observaciones de aula",
        ruta: _constants.MENU_OBSERVACIONES_AULA,
        icono: "Task01Icon",
        orden: 10,
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Mis observaciones",
        ruta: _constants.MENU_MIS_OBSERVACIONES,
        icono: "File02Icon",
        orden: 11,
        roles: [
            "Docente"
        ],
        habilitada: true
    },
    {
        nombre: "Indicadores",
        ruta: _constants.MENU_INDICADORES,
        icono: "ChartBarLineIcon",
        orden: 12,
        roles: DIRECCION,
        habilitada: true
    },
    {
        nombre: "Mis indicadores",
        ruta: _constants.MENU_MIS_INDICADORES,
        icono: "File02Icon",
        orden: 13,
        roles: [
            "Docente"
        ],
        habilitada: true
    },
    {
        nombre: "Planificación de sesiones",
        ruta: _constants.MENU_PLANIFICACION_SESIONES,
        icono: "BookOpen01Icon",
        orden: 14,
        roles: [
            "Docente"
        ],
        habilitada: true
    },
    {
        nombre: "Catálogo curricular",
        ruta: _constants.MENU_CATALOGO_CURRICULAR,
        icono: "BookOpen01Icon",
        orden: 15,
        roles: DIRECCION,
        habilitada: true
    }
];
function rolesDeOpcion(ruta) {
    return MENUS_SEGUIMIENTO_DOCENTE.find((m)=>m.ruta === ruta)?.roles ?? [];
}

//# sourceMappingURL=seed-menu-seguimiento-docente.js.map