import type {
  CreateDocenteDto,
  CreateDocenteResponseDto,
  DocenteQueryDto,
  DocenteResponseDto,
  PaginatedDocentesResponseDto,
  UpdateDocenteDto,
} from "../dto";

export interface DocenteCursorPayload {
  apellidoPaterno: string;
  apellidoMaterno: string;
  nombres: string;
  id: string;
}

export interface DocenteProcedureResultJson {
  data?: DocenteResponseDto[];
  hasMore?: boolean;
  nextCursorPaterno?: string | null;
  nextCursorMaterno?: string | null;
  nextCursorNombres?: string | null;
  nextCursorId?: string | null;
  limit?: number;
}

export interface DbDocentesProcedureExecutionResult {
  rows?: Array<{
    resultado?: DocenteProcedureResultJson;
  }>;
}

export interface RegistrarDocenteTransactionData {
  dto: CreateDocenteDto;
  actorId: string;
  cargoId: string;
  rolId: string;
  pinPlano: string;
  pinHash: string;
  codigoCredencial: string;
  tempPassword?: string | null;
  contrasenaHash?: string;
}

export interface IDocentesRepository {
  findAll(query?: DocenteQueryDto): Promise<PaginatedDocentesResponseDto>;
  findById(id: string): Promise<DocenteResponseDto | null>;
  findByPersonaId(personaId: string): Promise<DocenteResponseDto | null>;
  findByCodigo(codigo: string): Promise<DocenteResponseDto | null>;
  create(data: RegistrarDocenteTransactionData): Promise<CreateDocenteResponseDto>;
  update(id: string, dto: UpdateDocenteDto): Promise<DocenteResponseDto | null>;
  cesar(
    id: string,
    fechaCese: string,
    actorId: string,
  ): Promise<{
    docente: DocenteResponseDto;
    mantuvoCuentaActiva: boolean;
  } | null>;
  contarCargaVigente(docenteId: string): Promise<number>;
  reactivar(id: string, actorId: string): Promise<DocenteResponseDto | null>;
  obtenerDetalle?(docente: DocenteResponseDto): Promise<DocenteDetalleResponse>;
}

export type VistaDetalleDocente =
  | "resumen"
  | "secciones"
  | "horario"
  | "sesiones"
  | "notas"
  | "observaciones"
  | "historico"
  | "todo";

export interface DocenteDetalleResponse {
  docente: DocenteResponseDto;
  anioAcademico: { id: string; anio: number; estado: string } | null;
  conteos?: {
    cursos: number;
    tutorias: number;
    horasPlan: number;
    bloquesHorario: number;
    notasHorario: number;
    observacionesAula: number;
  };
  cargaActual: Array<{
    cursoSeccionId: string;
    cursoNombre: string;
    colorHex: string | null;
    seccionId: string;
    gradoId: string;
    gradoNumero: number;
    gradoNombre: string;
    seccionNombre: string;
    horasSemanales: number;
    totalEstudiantes: number;
  }>;
  tutorias: Array<{
    seccionId: string;
    gradoId: string;
    gradoNumero: number;
    gradoNombre: string;
    seccionNombre: string;
    aula: string | null;
    totalEstudiantes: number;
  }>;
  horarioSemanal: Array<{
    id: string;
    diaSemana: number;
    horaInicio: string;
    horaFin: string;
    cursoNombre: string;
    colorHex: string | null;
    seccionId: string;
    gradoId: string;
    gradoNumero: number;
    seccionNombre: string;
    aula: string | null;
  }>;
  resumenSesiones: {
    total: number;
    cumplidas: number;
    parciales: number;
    noCumplidas: number;
    justificadas: number;
    pendientes: number;
    minutosPerdidos: number;
  };
  ultimasSesiones: Array<{
    id: string;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    cursoNombre: string;
    seccionNombre: string;
    estado: string;
    tema: string | null;
    proposito?: string | null;
    evidencia?: string | null;
    observaciones?: string | null;
    justificacion?: string | null;
    planificada?: boolean;
    minutosPerdidos: number;
  }>;
  ultimasObservaciones: Array<{
    id: string;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    cursoNombre: string;
    seccionNombre: string;
    estado: string;
  }>;
  observacionesHorario: Array<{
    id: string;
    seccionId: string;
    horarioId: string | null;
    diaSemana: number | null;
    horaInicio: string | null;
    horaFin: string | null;
    cursoNombre: string | null;
    seccionNombre: string;
    tipo: "nota" | "observacion" | "cambio";
    contenido: string;
    documentoUrl: string | null;
    autorNombre: string;
    autorRol: string | null;
    creadoEn: string;
  }>;
}
