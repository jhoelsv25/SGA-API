/** Variables con los campos que cada persona puede actualizar de sí misma (separados por comas). */
export const VARIABLES_PERFIL = {
  persona: "perfil.campos_editables_persona",
  docente: "perfil.campos_editables_docente",
  estudiante: "perfil.campos_editables_estudiante",
  apoderado: "perfil.campos_editables_apoderado",
} as const;

export type SeccionPerfil = keyof typeof VARIABLES_PERFIL;

/** Valores iniciales de las variables: todo lo no crítico queda editable; nombre, documento, sexo y fecha de nacimiento se corrigen con sustento. */
export const CAMPOS_EDITABLES_INICIALES: Record<SeccionPerfil, string> = {
  persona: "direccion,distrito,telefono,celular,correo",
  docente: "especialidad,tituloProfesional",
  estudiante: "lenguaMaterna,religion,grupoSanguineo,alergias,condicionesMedicas,seguroSalud",
  apoderado: "ocupacion,centroLaboral,telefonoLaboral,gradoInstruccion",
};

/** Largo máximo de cada campo que alguna vez puede abrirse a edición (el de la columna). */
export const LARGO_CAMPOS: Record<SeccionPerfil, Readonly<Record<string, number>>> = {
  persona: { direccion: 255, distrito: 100, telefono: 20, celular: 20, correo: 100 },
  docente: { especialidad: 100, tituloProfesional: 150 },
  estudiante: {
    lenguaMaterna: 50,
    religion: 50,
    grupoSanguineo: 5,
    alergias: 255,
    condicionesMedicas: 500,
    seguroSalud: 100,
  },
  apoderado: { ocupacion: 100, centroLaboral: 150, telefonoLaboral: 20, gradoInstruccion: 20 },
};

export const MENSAJES_PERFIL = {
  SIN_PERSONA: "Su cuenta no está vinculada a una persona.",
  SIN_FICHA: "No tiene ficha de este tipo para actualizar.",
  CAMPO_NO_EDITABLE: (campo: string) =>
    `El campo «${campo}» no se puede modificar desde su perfil.`,
  CAMPO_LARGO: (campo: string, largo: number) =>
    `El campo «${campo}» admite hasta ${largo} caracteres.`,
  CORREO_INVALIDO: "Escriba un correo válido.",
  CORREO_DUPLICADO: "Ese correo ya lo usa otra persona.",
  SIMULACION: "No se puede modificar el perfil mientras se simula otro usuario.",
  GUARDADO: "Sus datos se actualizaron.",
} as const;
