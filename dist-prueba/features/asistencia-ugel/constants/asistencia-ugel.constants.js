/** RF-025: reporte mensual de asistencia a la UGEL (RSG 326-2017-MINEDU y RSG 121-2018-MINEDU). */ /**
 * Leyenda del Anexo 03. El modificado por la RSG 121-2018 no tiene 3T: solo se muestra si la
 * UGEL lo pide y se activa en Variables.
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
    get CODIGOS_TIPO_NOVEDAD () {
        return CODIGOS_TIPO_NOVEDAD;
    },
    get LEYENDA_ANEXO_03 () {
        return LEYENDA_ANEXO_03;
    },
    get MENSAJES_REPORTE () {
        return MENSAJES_REPORTE;
    },
    get TIPOS_DE_UN_DIA () {
        return TIPOS_DE_UN_DIA;
    },
    get TIPOS_NOVEDAD () {
        return TIPOS_NOVEDAD;
    },
    get VARIABLES_REPORTE () {
        return VARIABLES_REPORTE;
    },
    get leyendaAnexo03 () {
        return leyendaAnexo03;
    }
});
const LEYENDA_ANEXO_03 = [
    [
        "A",
        "Día laborado"
    ],
    [
        "I",
        "Inasistencia injustificada"
    ],
    [
        "3T",
        "Tercera tardanza, considerada como inasistencia injustificada"
    ],
    [
        "J",
        "Inasistencia justificada (licencia, permiso, vacaciones)"
    ],
    [
        "L",
        "Licencia sin goce de remuneraciones"
    ],
    [
        "P",
        "Permiso sin goce de remuneraciones"
    ],
    [
        "T",
        "Tardanza"
    ],
    [
        "H",
        "Huelga o paro"
    ]
];
const leyendaAnexo03 = (conTerceraTardanza)=>LEYENDA_ANEXO_03.filter(([codigo])=>conTerceraTardanza || codigo !== "3T");
const TIPOS_NOVEDAD = {
    licencia_con_goce: {
        etiqueta: "Licencia con goce",
        codigo: "J"
    },
    licencia_sin_goce: {
        etiqueta: "Licencia sin goce de remuneraciones",
        codigo: "L"
    },
    permiso_con_goce: {
        etiqueta: "Permiso con goce",
        codigo: "J"
    },
    permiso_sin_goce: {
        etiqueta: "Permiso sin goce de remuneraciones",
        codigo: "P"
    },
    vacaciones: {
        etiqueta: "Vacaciones",
        codigo: "J"
    },
    huelga: {
        etiqueta: "Huelga o paro",
        codigo: "H"
    },
    // RM 239-2025: las semanas de gestión pueden ser virtuales.
    trabajo_remoto: {
        etiqueta: "Trabajo virtual en día sin clases",
        codigo: "A"
    },
    // 6.1.5: queda justificada solo la marca omitida que se indique.
    omision_justificada: {
        etiqueta: "Omisión de marca justificada",
        codigo: null
    }
};
const CODIGOS_TIPO_NOVEDAD = Object.keys(TIPOS_NOVEDAD);
const TIPOS_DE_UN_DIA = [
    "permiso_con_goce",
    "permiso_sin_goce",
    "omision_justificada"
];
const VARIABLES_REPORTE = {
    TARDANZAS_PARA_INASISTENCIA: {
        codigo: "asistencia.tardanzas_para_inasistencia",
        porDefecto: 0
    },
    INCOMPLETA_ES_INASISTENCIA: {
        codigo: "asistencia.marca_incompleta_es_inasistencia",
        porDefecto: true
    },
    OMISIONES_POR_MES: {
        codigo: "asistencia.omisiones_justificables_mes",
        porDefecto: 1
    },
    HORAS_PARA_JUSTIFICAR: {
        codigo: "asistencia.horas_para_justificar_omision",
        porDefecto: 24
    },
    NIVEL_MODALIDAD: {
        codigo: "asistencia.reporte_nivel_modalidad",
        porDefecto: "EBR - Secundaria"
    },
    TURNO: {
        codigo: "asistencia.reporte_turno",
        porDefecto: "Mañana"
    }
};
const MENSAJES_REPORTE = {
    SIN_TURNO_DOCENTES: "Configure y active el turno de docentes en Turnos antes de generar el reporte.",
    MES_FUTURO: "Todavía no empieza el mes pedido.",
    PERSONA_NO_ES_PERSONAL: "La persona no es docente ni auxiliar de educación.",
    RANGO_INVALIDO: "La fecha final no puede ser anterior a la inicial.",
    UN_SOLO_DIA: "Este tipo se registra por un solo día.",
    FALTAN_MINUTOS: "Indique los minutos del permiso sin goce (los pide el Anexo 04).",
    CRUCE: "La persona ya tiene una justificación en esas fechas.",
    FALTA_PRESENTACION: "Indique cuándo se presentó el sustento de la omisión.",
    PRESENTACION_FUTURA: "La presentación del sustento no puede ser futura ni anterior a la omisión.",
    PRESENTACION_FUERA_DE_PLAZO: (horas)=>`El sustento se presentó después del plazo de ${horas} horas.`,
    LIMITE_OMISIONES: (limite)=>`Ya se usó el límite de ${limite} omisión(es) justificada(s) en el mes.`,
    NOVEDAD_NO_ENCONTRADA: "Justificación no encontrada.",
    YA_ANULADA: "La justificación ya está anulada.",
    FALTA_MARCA_OMITIDA: "Indique si faltó la marca de ingreso o la de salida.",
    OMISION_SIN_HORARIO: "Ese día la persona no tiene un turno activo.",
    REMOTO_CON_CLASES: "El trabajo virtual solo se registra en días sin clases en los que el personal trabaja. Revise el Calendario.",
    GUARDADA: "Justificación registrada.",
    ANULADA: "Justificación anulada."
};

//# sourceMappingURL=asistencia-ugel.constants.js.map