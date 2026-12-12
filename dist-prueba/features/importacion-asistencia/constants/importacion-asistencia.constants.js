/** Variables de sistema de la importación de asistencia del personal (RF-022 V10). */ "use strict";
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
    get CARPETA_IMPORTACIONES_ASISTENCIA () {
        return CARPETA_IMPORTACIONES_ASISTENCIA;
    },
    get ESTADOS_IMPORTACION () {
        return ESTADOS_IMPORTACION;
    },
    get IMPORTACION_ARCHIVO_MAX_BYTES () {
        return IMPORTACION_ARCHIVO_MAX_BYTES;
    },
    get MENSAJES_IMPORTACION () {
        return MENSAJES_IMPORTACION;
    },
    get MENSAJES_IMPORTACION_FLUJO () {
        return MENSAJES_IMPORTACION_FLUJO;
    },
    get VALORES_POR_DEFECTO_IMPORTACION () {
        return VALORES_POR_DEFECTO_IMPORTACION;
    },
    get VARIABLES_IMPORTACION () {
        return VARIABLES_IMPORTACION;
    }
});
const VARIABLES_IMPORTACION = {
    NOMBRE_HOJA: "asistencia.excel_nombre_hoja",
    TOLERANCIA_MIN: "asistencia.excel_tolerancia_tardanza_min",
    ROLES_CERRAR_MES: "asistencia.roles_cerrar_mes",
    TARDANZAS_PARA_DESCUENTO: "asistencia.tardanzas_para_inasistencia",
    AGENTE_HABILITADO: "biometrico.agente_habilitado"
};
const VALORES_POR_DEFECTO_IMPORTACION = {
    NOMBRE_HOJA: "Attendance Record",
    TOLERANCIA_MIN: 0,
    TARDANZAS_PARA_DESCUENTO: 3
};
const MENSAJES_IMPORTACION = {
    ARCHIVO_NO_LEGIBLE: "No se pudo leer el archivo. Suba el Excel (.xls o .xlsx) que exporta el reloj.",
    HOJA_NO_ENCONTRADA: (nombre, hojas)=>`No se encontró la hoja «${nombre}». Hojas del archivo: ${hojas.join(", ")}.`,
    SIN_PERIODO: "No se encontró el periodo («Made Date:») en la hoja.",
    SIN_ENCABEZADO: "No se encontró el encabezado «Employee ID» con los días del mes.",
    PERIODO_NO_ES_UN_MES: "El archivo debe corresponder a un solo mes.",
    PERIODO_DISTINTO: (esperado, archivo)=>`El periodo del archivo (${archivo}) no coincide con el mes elegido (${esperado}).`
};
const MENSAJES_IMPORTACION_FLUJO = {
    MES_INVALIDO: "Elija un mes válido (AAAA-MM).",
    SIN_ARCHIVO: "Suba el archivo Excel del reloj.",
    ARCHIVO_INVALIDO: "Suba un Excel (.xls o .xlsx) de menos de 10 MB.",
    MES_CERRADO: "La asistencia de este mes ya está cerrada. No se puede importar ni cambiar.",
    NO_EXISTE: "La importación no existe.",
    SOLO_BORRADOR: "Esta importación ya se confirmó. Solo se pueden corregir las importaciones en borrador.",
    YA_CONFIRMADA: (codigo)=>`Ya hay una importación confirmada de este mes (${codigo}). Confirme el reemplazo para continuar.`,
    SIN_VINCULAR: (cantidad)=>`Hay ${cantidad} empleado(s) con marcas sin vincular a una persona. Vincúlelos o ignórelos antes de confirmar.`,
    EMPLEADO_NO_EXISTE: "El código no está en el archivo.",
    FECHA_FUERA_DEL_PERIODO: "La fecha no está dentro del periodo del archivo.",
    HORA_INVALIDA: "Cada hora debe tener el formato HH:mm.",
    PERSONA_NO_ENCONTRADA: "La persona no existe.",
    NO_PUEDE_CERRAR: "Su rol no puede cerrar la asistencia del mes.",
    SOLO_CONFIRMADA_SE_CIERRA: "Solo se cierra una importación confirmada.",
    CONFIRMADA: (codigo, marcaciones)=>`Importación ${codigo} confirmada: ${marcaciones} marcaciones registradas.`,
    CERRADA: (codigo)=>`Asistencia cerrada con la importación ${codigo}.`
};
const IMPORTACION_ARCHIVO_MAX_BYTES = 10 * 1024 * 1024;
const CARPETA_IMPORTACIONES_ASISTENCIA = "asistencia-excel";
const ESTADOS_IMPORTACION = [
    "borrador",
    "confirmada",
    "cerrada",
    "reemplazada"
];

//# sourceMappingURL=importacion-asistencia.constants.js.map