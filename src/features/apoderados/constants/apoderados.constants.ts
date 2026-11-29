/** Los valores están en la tabla del sistema `grado_instruccion` (RF-026). */
export type GradoInstruccion = string;

/** Los valores están en la tabla del sistema `parentesco` (RF-026). */
export type Parentesco = string;

export const APODERADO_MESSAGES = {
  SEGUNDO_PRINCIPAL: "El estudiante ya tiene un apoderado principal. Se cambiará al nuevo.",
  VINCULO_REPETIDO: "Este apoderado ya está vinculado al estudiante.",
  PERSONA_YA_APODERADO: "Esta persona ya está registrada como apoderado.",
  NOT_FOUND: "Apoderado no encontrado.",
  ESTUDIANTE_NOT_FOUND: "Estudiante no encontrado.",
  VINCULO_NOT_FOUND: "El vínculo familiar no existe.",
  ROL_NOT_FOUND: "No se encontró el rol Apoderado en el catálogo.",
  CARGO_NOT_FOUND: "No se encontró el cargo Apoderado(a) en el catálogo.",
  DELETED_SUCCESS: "Apoderado eliminado correctamente.",
  DESVINCULADO_SUCCESS: "Vínculo familiar retirado correctamente.",
} as const;

export const CARGO_APODERADO_DEFAULT = "Apoderado(a)";
export const ROL_APODERADO_DEFAULT = "Apoderado";
