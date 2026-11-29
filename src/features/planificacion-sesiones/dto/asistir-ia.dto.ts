import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID, MaxLength, MinLength } from "class-validator";
import type { Momento } from "../constants";

export class AsistirPlanificacionIaDto {
  @ApiProperty({ description: "Bloque del horario del docente que se está planificando" })
  @IsUUID()
  horarioId!: string;

  @ApiProperty({
    example: "Divisibilidad en números naturales",
    description: "Tema o campo temático principal de la sesión",
  })
  @IsString()
  @MinLength(3, { message: "Indique el tema de la sesión (mínimo 3 caracteres)." })
  @MaxLength(300)
  tema!: string;

  @ApiPropertyOptional({
    description:
      "Competencia del área preseleccionada (opcional; si se omite, la IA elige del catálogo)",
  })
  @IsOptional()
  @IsUUID()
  competenciaId?: string;

  @ApiPropertyOptional({
    example: "Enfocar en problemas de reparto en una cooperativa y usar hoja de cálculo",
    description: "Indicaciones pedagógicas o contexto adicional para personalizar la sesión",
  })
  @IsOptional()
  @IsString()
  @MaxLength(1500)
  indicaciones?: string;
}

export interface SugerenciaPlanificacionIa {
  titulo: string;
  proposito: string;
  competencias: {
    competenciaId: string;
    capacidades: string[];
    desempenos: { desempenoId?: string; texto: string }[];
    campoTematico: string;
  }[];
  enfoques: {
    enfoqueId: string;
    valores: string[];
    acciones: string[];
  }[];
  competenciasTransversales: {
    competenciaId: string;
    capacidades: string[];
    desempeno?: string;
  }[];
  momentos: {
    momento: Momento;
    actividades: string;
    minutos: number;
  }[];
  mapaVisual: {
    concepto: string;
    definicion: string;
  }[];
  criterios: string[];
  criteriosDescripcion: string[];
  finalidad: string;
  evidencia: string;
  producto: string;
  instrumentoCodigo?: string;
  acuerdos: string[];
  materiales: {
    recursos: string[];
    comunidad: string[];
  };
}

export interface RespuestaAsistirPlanificacionIa {
  sugerencia: SugerenciaPlanificacionIa;
  modelo: string;
  mensaje: string;
}
