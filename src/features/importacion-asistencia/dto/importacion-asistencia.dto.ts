import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
} from "class-validator";
import { MENSAJES_IMPORTACION_FLUJO } from "../constants/importacion-asistencia.constants";

export class CrearImportacionDto {
  @ApiProperty({ example: "2026-10", description: "Mes de la asistencia (AAAA-MM)" })
  @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, { message: MENSAJES_IMPORTACION_FLUJO.MES_INVALIDO })
  mes!: string;
}

export class VincularEmpleadoDto {
  @ApiProperty({ description: "Código (Employee ID) del reloj" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  codigo!: string;

  @ApiPropertyOptional({
    description: "Persona a la que corresponde; null ignora al empleado",
    nullable: true,
  })
  @IsOptional()
  @IsUUID()
  personaId?: string | null;

  @ApiPropertyOptional({ description: "Guardar el código como el código biométrico de la persona" })
  @IsOptional()
  @IsBoolean()
  guardarEnPersona?: boolean;
}

export class CorregirMarcasDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  codigo!: string;

  @ApiProperty({ example: "2026-10-05" })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  fecha!: string;

  @ApiProperty({
    example: ["07:55", "15:30"],
    description: "Todas las marcas del día; vacío las borra",
  })
  @IsArray()
  @ArrayMaxSize(20)
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    each: true,
    message: MENSAJES_IMPORTACION_FLUJO.HORA_INVALIDA,
  })
  @Type(() => String)
  marcas!: string[];
}

export class ConfirmarImportacionDto {
  @ApiPropertyOptional({
    description: "Confirma que reemplaza la importación confirmada del mismo mes",
  })
  @IsOptional()
  @IsBoolean()
  reemplazar?: boolean;
}
