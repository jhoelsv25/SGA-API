import type { EstudianteResponseDto } from "../dto";

export type VistaDetalleEstudiante =
  | "resumen"
  | "asistencia"
  | "academico"
  | "conducta"
  | "horario"
  | "todo";

export interface EstudianteDetalleMatriculaActual {
  id: string;
  codigo: string;
  estado: string;
  tipo: string;
  fechaMatricula: string;
  esRepitente: boolean;
  colegioProcedencia: string | null;
  anio: number;
  seccionId: string;
  seccionNombre: string;
  aula: string | null;
  gradoId: string;
  gradoNumero: number;
  gradoNombre: string;
  tutorId: string | null;
  tutorNombre: string | null;
}

export interface EstudianteDetalleResumenAsistencia {
  total: number;
  presentes: number;
  tardanzas: number;
  faltas: number;
  justificadas: number;
  porcentajeAsistencia: number;
}

export interface EstudianteDetalleResumenTareas {
  total: number;
  entregadas: number;
  calificadas: number;
  pendientes: number;
  tardias: number;
  promedioNota: number | null;
}

export interface EstudianteDetalleResumenConducta {
  totalIncidencias: number;
  meritos: number;
  faltas: number;
  observaciones: number;
}

export interface EstudianteDetalleConteos {
  asistencias: number;
  libretas: number;
  tareas: number;
  incidencias: number;
  observaciones: number;
  matriculas: number;
  bloquesHorario: number;
  cursos: number;
}

export interface EstudianteDetalleAsistenciaItem {
  id: string;
  fecha: string;
  estado: "presente" | "tardanza" | "falta" | "falta_justificada";
  cursoNombre: string;
  cursoColor: string | null;
  justificacion: string | null;
  registradoEn: string;
}

export interface EstudianteDetalleMatriculaItem {
  id: string;
  anio: number;
  anioEstado: string;
  codigo: string;
  gradoNombre: string;
  seccionNombre: string;
  tipo: string;
  estado: string;
  fechaMatricula: string;
  esRepitente: boolean;
  colegioProcedencia: string | null;
}

export interface EstudianteDetalleLibretaItem {
  id: string;
  anio: number;
  periodoId: string;
  periodoNombre: string;
  periodoNumero: number;
  estado: string;
  archivoUrl: string | null;
  tieneContenido: boolean;
  subidoEn: string | null;
  vistoEn: string | null;
}

export interface EstudianteDetalleTareaItem {
  id: string;
  titulo: string;
  tipo: string;
  cursoNombre: string;
  cursoColor: string | null;
  fechaLimite: string;
  puntajeMaximo: number;
  estadoEntrega: string;
  nota: number | null;
  esTardia: boolean;
  entregadaEn: string | null;
}

export interface EstudianteDetalleIncidenciaItem {
  id: string;
  fecha: string;
  tipo: "merito" | "falta";
  categoria: string;
  gravedad: string | null;
  descripcion: string;
  lugar: string | null;
  medidasTomadas: string | null;
  apoderadoNotificado: boolean;
  periodoNombre: string;
  registradoPorNombre: string;
}

export interface EstudianteDetalleObservacionItem {
  id: string;
  fecha: string;
  tipo: string;
  observacion: string;
  seguimiento: string | null;
  derivadoA: string | null;
  esConfidencial: boolean;
  registradoPorNombre: string;
}

export interface EstudianteDetalleBloqueHorario {
  id: string;
  diaSemana: number;
  horaInicio: string;
  horaFin: string;
  tipoBloque: "clase" | "receso";
  aula: string | null;
  cursoNombre: string | null;
  cursoColor: string | null;
  docenteId: string | null;
  docenteNombre: string | null;
}

export interface EstudianteDetallePayloadSql {
  anioAcademico: { id: string; anio: number; estado: string } | null;
  matriculaActual: EstudianteDetalleMatriculaActual | null;
  resumenAsistencia: EstudianteDetalleResumenAsistencia;
  resumenTareas: EstudianteDetalleResumenTareas;
  resumenConducta: EstudianteDetalleResumenConducta;
  conteos: EstudianteDetalleConteos;
  asistencias: EstudianteDetalleAsistenciaItem[];
  matriculas: EstudianteDetalleMatriculaItem[];
  libretas: EstudianteDetalleLibretaItem[];
  tareas: EstudianteDetalleTareaItem[];
  incidencias: EstudianteDetalleIncidenciaItem[];
  observaciones: EstudianteDetalleObservacionItem[];
  horario: EstudianteDetalleBloqueHorario[];
}

export interface EstudianteDetalleResponse extends EstudianteDetallePayloadSql {
  estudiante: EstudianteResponseDto;
}
