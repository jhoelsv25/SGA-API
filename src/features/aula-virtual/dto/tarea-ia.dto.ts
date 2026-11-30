import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  ArrayMinSize,
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";
import { TIPOS_PREGUNTA, TIPOS_TAREA, type TipoPregunta, type TipoTarea } from "../constants";

export const DIFICULTADES_TAREA_IA = ["basico", "intermedio", "avanzado"] as const;
export type DificultadTareaIa = (typeof DIFICULTADES_TAREA_IA)[number];

export class AsistirTareaIaDto {
  @ApiProperty({ enum: TIPOS_TAREA, example: "cuestionario" })
  @IsIn(TIPOS_TAREA, { message: "Seleccione un tipo de actividad válido." })
  tipo!: TipoTarea;

  @ApiProperty({ example: "Ecuaciones de primer grado con una incógnita" })
  @IsString({ message: "El tema es obligatorio." })
  @IsNotEmpty({ message: "Indique el tema de la actividad." })
  @MinLength(3, { message: "El tema debe tener al menos 3 caracteres." })
  @MaxLength(200, { message: "El tema no puede superar los 200 caracteres." })
  tema!: string;

  @ApiPropertyOptional({ example: "Unidad 1: Ecuaciones y funciones" })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  unidadTitulo?: string;

  @ApiPropertyOptional({ example: 5, minimum: 1, maximum: 20 })
  @IsOptional()
  @IsInt({ message: "La cantidad de preguntas debe ser un número entero." })
  @Min(1, { message: "Debe solicitar al menos 1 pregunta." })
  @Max(20, { message: "Se pueden generar como máximo 20 preguntas." })
  cantidadPreguntas?: number;

  @ApiPropertyOptional({ enum: TIPOS_PREGUNTA, isArray: true })
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1, { message: "Seleccione al menos un tipo de pregunta." })
  @IsIn(TIPOS_PREGUNTA, { each: true, message: "Tipo de pregunta no válido." })
  tiposPregunta?: TipoPregunta[];

  @ApiPropertyOptional({ enum: DIFICULTADES_TAREA_IA, default: "intermedio" })
  @IsOptional()
  @IsIn(DIFICULTADES_TAREA_IA, { message: "Nivel de dificultad inválido." })
  dificultad?: DificultadTareaIa;

  @ApiPropertyOptional({ example: "Incluir problemas contextualizados de la vida cotidiana." })
  @IsOptional()
  @IsString()
  @MaxLength(600)
  indicaciones?: string;
}

export interface OpcionSugeridaIa {
  texto: string;
  esCorrecta: boolean;
  orden: number;
}

export interface PreguntaSugeridaIa {
  enunciado: string;
  tipo: TipoPregunta;
  puntaje: number;
  orden: number;
  opciones?: OpcionSugeridaIa[];
}

export interface SugerenciaTareaIa {
  titulo: string;
  instrucciones: string;
  preguntas?: PreguntaSugeridaIa[];
}

export interface RespuestaAsistirTareaIa {
  sugerencia: SugerenciaTareaIa;
  meta: {
    proveedor: string;
    modelo: string;
    duracionMs: number;
  };
}

export interface EstadoIaTareasResponse {
  disponible: boolean;
}
