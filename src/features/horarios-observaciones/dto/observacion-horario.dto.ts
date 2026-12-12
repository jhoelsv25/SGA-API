import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
} from "class-validator";

export const TIPOS_OBSERVACION_HORARIO = ["nota", "observacion", "cambio"] as const;
export type TipoObservacionHorario = (typeof TIPOS_OBSERVACION_HORARIO)[number];

export class CrearObservacionHorarioDto {
  @ApiPropertyOptional({
    description: "UUID del bloque horario específico al que se asocia la observación (opcional)",
  })
  @IsOptional()
  @IsUUID("4", { message: "El bloque de horario no es válido." })
  horarioId?: string;

  @ApiPropertyOptional({
    description: "Fecha calendario exacta de la clase asociada (YYYY-MM-DD)",
    example: "2026-12-07",
  })
  @IsOptional()
  @IsDateString({}, { message: "La fecha de la clase debe tener formato YYYY-MM-DD." })
  fechaClase?: string;

  @ApiPropertyOptional({
    enum: TIPOS_OBSERVACION_HORARIO,
    default: "observacion",
    description: "Clasificación del registro histórico",
  })
  @IsOptional()
  @IsIn(TIPOS_OBSERVACION_HORARIO)
  tipo?: TipoObservacionHorario;

  @ApiProperty({
    description: "Contenido de la nota u observación histórica del horario",
    example: "Se movió Matemática del jueves al viernes por coordinación de área.",
    maxLength: 1000,
  })
  @IsString()
  @IsNotEmpty({ message: "Escriba una nota u observación." })
  @MaxLength(1000, { message: "La observación no puede superar los 1000 caracteres." })
  contenido!: string;

  @ApiPropertyOptional({
    description: "Enlace URL opcional de documento o sustento (ej. Google Drive, PDF)",
    example: "https://drive.google.com/file/d/...",
    maxLength: 500,
  })
  @IsOptional()
  @IsUrl(
    { require_protocol: true, protocols: ["http", "https"] },
    { message: "Ingrese una URL válida que empiece con http:// o https://." },
  )
  @MaxLength(500, { message: "La URL no puede superar los 500 caracteres." })
  documentoUrl?: string;
}

export class ObservacionHorarioResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  seccionId!: string;

  @ApiPropertyOptional({ nullable: true })
  horarioId!: string | null;

  @ApiPropertyOptional({ nullable: true })
  fechaClase!: string | null;

  @ApiPropertyOptional({ nullable: true })
  diaSemana!: number | null;

  @ApiPropertyOptional({ nullable: true })
  horaInicio!: string | null;

  @ApiPropertyOptional({ nullable: true })
  horaFin!: string | null;

  @ApiPropertyOptional({ nullable: true })
  cursoNombre!: string | null;

  @ApiPropertyOptional({ nullable: true })
  seccionNombre?: string | null;

  @ApiProperty({ enum: TIPOS_OBSERVACION_HORARIO })
  tipo!: TipoObservacionHorario;

  @ApiProperty()
  contenido!: string;

  @ApiPropertyOptional({ nullable: true })
  documentoUrl!: string | null;

  @ApiProperty()
  autorId!: string;

  @ApiProperty()
  autorNombre!: string;

  @ApiPropertyOptional({ nullable: true })
  autorRol!: string | null;

  @ApiProperty()
  creadoEn!: string;
}

export class ObservacionesHorarioQueryDto {
  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 8, minimum: 1, maximum: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 8;

  @ApiPropertyOptional({ enum: TIPOS_OBSERVACION_HORARIO })
  @IsOptional()
  @IsIn(TIPOS_OBSERVACION_HORARIO)
  tipo?: TipoObservacionHorario;

  @ApiPropertyOptional({ description: "Nombre exacto del curso" })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  curso?: string;

  @ApiPropertyOptional({ description: "UUID de la sección (útil al consultar por docente)" })
  @IsOptional()
  @IsUUID("4")
  seccionId?: string;

  @ApiPropertyOptional({ description: "UUID de un bloque horario específico" })
  @IsOptional()
  @IsUUID("4")
  horarioId?: string;

  @ApiPropertyOptional({ description: "Mes en formato YYYY-MM", example: "2026-12" })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}$/, { message: "El mes debe tener formato YYYY-MM." })
  mes?: string;

  @ApiPropertyOptional({ description: "Búsqueda libre en contenido, autor, curso o fecha" })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;
}

export interface PaginatedObservacionesHorarioResponse {
  data: ObservacionHorarioResponseDto[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filtros: {
    cursos: string[];
    secciones: Array<{ id: string; nombre: string }>;
    meses: string[];
  };
}
