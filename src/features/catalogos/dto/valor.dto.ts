import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from "class-validator";
import { MENSAJES_TABLAS } from "../constants";

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const FECHA_INVALIDA = "Indique una fecha válida (AAAA-MM-DD).";
const recortar = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim().replace(/\s+/g, " ") : value;

export class ActualizarValorDto {
  @ApiPropertyOptional({ example: "Padrastro" })
  @ValidateIf((_, valor) => valor !== undefined)
  @Transform(recortar)
  @IsString()
  @IsNotEmpty({ message: MENSAJES_TABLAS.NOMBRE_OBLIGATORIO })
  @MaxLength(150, { message: "El nombre admite hasta 150 caracteres." })
  nombre?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(999)
  orden?: number;

  @ApiPropertyOptional({ nullable: true, example: "2027-03-01" })
  @IsOptional()
  @Matches(FECHA, { message: FECHA_INVALIDA })
  vigenteDesde?: string | null;

  @ApiPropertyOptional({ nullable: true, example: "2027-12-31" })
  @IsOptional()
  @Matches(FECHA, { message: FECHA_INVALIDA })
  vigenteHasta?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  activo?: boolean;

  @ApiPropertyOptional({ description: "Solo en los tipos de evento" })
  @IsOptional()
  @IsBoolean()
  suspendeClases?: boolean;
}

export class CrearValorDto extends ActualizarValorDto {
  @ApiProperty({ example: "Padrastro" })
  @Transform(recortar)
  @IsString({ message: MENSAJES_TABLAS.NOMBRE_OBLIGATORIO })
  @IsNotEmpty({ message: MENSAJES_TABLAS.NOMBRE_OBLIGATORIO })
  @MaxLength(150, { message: "El nombre admite hasta 150 caracteres." })
  declare nombre: string;
}
