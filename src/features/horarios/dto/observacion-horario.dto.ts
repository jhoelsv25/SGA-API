import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export const TIPOS_OBSERVACION_HORARIO = ["nota", "observacion", "cambio"] as const;
export type TipoObservacionHorario = (typeof TIPOS_OBSERVACION_HORARIO)[number];

export class CrearObservacionHorarioDto {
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
}

export class ObservacionHorarioResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  seccionId!: string;

  @ApiProperty({ enum: TIPOS_OBSERVACION_HORARIO })
  tipo!: TipoObservacionHorario;

  @ApiProperty()
  contenido!: string;

  @ApiProperty()
  autorId!: string;

  @ApiProperty()
  autorNombre!: string;

  @ApiPropertyOptional({ nullable: true })
  autorRol!: string | null;

  @ApiProperty()
  creadoEn!: string;
}
