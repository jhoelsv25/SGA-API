export const VARIABLE_TIPOS = [
  "texto",
  "entero",
  "decimal",
  "booleano",
  "fecha",
  "hora",
  "lista",
] as const;

export type VariableTipo = (typeof VARIABLE_TIPOS)[number];

export const ERROR_MESSAGES = {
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
  VARIABLE_NO_ENCONTRADA: "Variable no encontrada.",
} as const;

export const TIPOS_PESO_NOTA = ["examen", "cuestionario", "trabajo", "proyecto"] as const;
export const PREFIJO_PESO_NOTA = "nota.peso_";

/** Variables de tipo lista cuyos valores corresponden a nombres de la tabla `roles`. */
export const VARIABLES_ROL_LISTA: ReadonlySet<string> = new Set([
  "sesion.roles_firma_contingencia",
  "tablas.roles_administran",
  "materiales.aprobar_cambio_fecha",
]);

/** Variable de tipo lista cuyos códigos provienen de `valores_catalogo` (`motivo_justificacion`). */
export const VARIABLE_MOTIVOS_DOCUMENTO = "sesion.justificacion_motivos_con_documento";

/** Variables que admiten quedar vacías según su propia regla de negocio. */
export const VARIABLES_VACIO_PERMITIDO: ReadonlySet<string> = new Set([
  "sesion.roles_firma_contingencia",
  "institucion.lema_anual",
]);
