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
    get ERROR_MESSAGES () {
        return ERROR_MESSAGES;
    },
    get PREFIJO_PESO_NOTA () {
        return PREFIJO_PESO_NOTA;
    },
    get TIPOS_PESO_NOTA () {
        return TIPOS_PESO_NOTA;
    },
    get VARIABLES_ROL_LISTA () {
        return VARIABLES_ROL_LISTA;
    },
    get VARIABLES_VACIO_PERMITIDO () {
        return VARIABLES_VACIO_PERMITIDO;
    },
    get VARIABLE_MOTIVOS_DOCUMENTO () {
        return VARIABLE_MOTIVOS_DOCUMENTO;
    },
    get VARIABLE_TIPOS () {
        return VARIABLE_TIPOS;
    }
});
const VARIABLE_TIPOS = [
    "texto",
    "entero",
    "decimal",
    "booleano",
    "fecha",
    "hora",
    "lista"
];
const ERROR_MESSAGES = {
    MOTIVO_REQUERIDO: "Indique el motivo del cambio.",
    NUMERO_ENTERO: "Ingrese un número entero.",
    NUMERO_DECIMAL: "Ingrese un número decimal válido.",
    BOOLEANO_INVALIDO: "Ingrese un valor booleano válido (true o false).",
    FECHA_INVALIDA: "Ingrese una fecha válida en formato AAAA-MM-DD.",
    HORA_INVALIDA: "Ingrese una hora válida en formato HH:MM.",
    LISTA_ELEMENTO_VACIO: "La lista no puede contener elementos vacíos entre comas.",
    VALOR_RANGO_0_60: "El valor debe estar entre 0 y 60.",
    PESOS_SUMA_100: "Los pesos de la nota deben sumar 100 %.",
    PESO_FUERA_DE_RANGO: "Cada peso debe estar entre 0 y 100.",
    VARIABLE_NO_EDITABLE: "Esta variable no es editable.",
    VARIABLE_NO_ENCONTRADA: "Variable no encontrada."
};
const TIPOS_PESO_NOTA = [
    "examen",
    "cuestionario",
    "trabajo",
    "proyecto"
];
const PREFIJO_PESO_NOTA = "nota.peso_";
const VARIABLES_ROL_LISTA = new Set([
    "sesion.roles_firma_contingencia",
    "tablas.roles_administran",
    "materiales.aprobar_cambio_fecha"
]);
const VARIABLE_MOTIVOS_DOCUMENTO = "sesion.justificacion_motivos_con_documento";
const VARIABLES_VACIO_PERMITIDO = new Set([
    "sesion.roles_firma_contingencia",
    "institucion.lema_anual"
]);

//# sourceMappingURL=variables-sistema.constants.js.map