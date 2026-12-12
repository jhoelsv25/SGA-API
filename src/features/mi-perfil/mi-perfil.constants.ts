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
  docente: "especialidad,tituloProfesional,colegiosAnteriores",
  estudiante: "lenguaMaterna,religion,grupoSanguineo,alergias,condicionesMedicas,seguroSalud",
  apoderado: "ocupacion,centroLaboral,telefonoLaboral,gradoInstruccion",
};

/** Largo máximo de cada campo que alguna vez puede abrirse a edición (el de la columna). */
export const LARGO_CAMPOS: Record<SeccionPerfil, Readonly<Record<string, number>>> = {
  persona: { direccion: 255, distrito: 100, telefono: 20, celular: 20, correo: 100 },
  docente: { especialidad: 100, tituloProfesional: 150, colegiosAnteriores: 1000 },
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
  CRITICO_SIN_PERMISO:
    "Sus datos críticos (documento, nombres, apellidos, sexo, fecha de nacimiento) solo los corrige Dirección o el Administrador.",
  CRITICO_MOTIVO:
    "Indique el motivo de la corrección de sus datos críticos (al menos 5 caracteres).",
  CRITICO_INVALIDO: (campo: string) => `El dato «${campo}» no es válido.`,
  CRITICO_OBLIGATORIO: (campo: string) => `El dato «${campo}» es obligatorio.`,
  DOCUMENTO_DUPLICADO: "Ese documento ya pertenece a otra persona.",
} as const;

/** Permiso (variable `permiso.perfil.datos_criticos`) para corregir los datos críticos propios. */
export const PERMISO_DATOS_CRITICOS = "permiso.perfil.datos_criticos" as const;

/** Datos críticos de la persona, los mismos de RF-007 (`CAMPOS_CRITICOS` de Personas). */
export const LARGO_CRITICOS: Readonly<Record<string, number>> = {
  tipoDocumento: 20,
  numeroDocumento: 20,
  nombres: 100,
  apellidoPaterno: 60,
  apellidoMaterno: 60,
  sexo: 1,
  fechaNacimiento: 10,
};

/** Críticos que no pueden quedar vacíos (las columnas son NOT NULL). */
export const CRITICOS_OBLIGATORIOS = [
  "tipoDocumento",
  "numeroDocumento",
  "nombres",
  "apellidoPaterno",
  "sexo",
];
