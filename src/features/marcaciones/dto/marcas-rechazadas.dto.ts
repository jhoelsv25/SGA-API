import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
} from "class-validator";

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const MENSAJE_FECHA = "La fecha debe tener el formato AAAA-MM-DD.";

export class MarcasRechazadasRangoQueryDto {
  @ApiPropertyOptional({ example: "2026-11-25", description: "Por defecto, hace 6 días (7 días)" })
  @IsOptional()
  @Matches(FECHA, { message: MENSAJE_FECHA })
  desde?: string;

  @ApiPropertyOptional({ example: "2026-12-01", description: "Por defecto, hoy" })
  @IsOptional()
  @Matches(FECHA, { message: MENSAJE_FECHA })
  hasta?: string;
}

export class ListarMarcasRechazadasQueryDto extends MarcasRechazadasRangoQueryDto {
  @ApiPropertyOptional({ description: "Texto contenido en el motivo del rechazo" })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  motivo?: string;

  @ApiPropertyOptional({ description: "Código de usuario del reloj (contiene)" })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  codigo?: string;

  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pagina?: number;

  @ApiPropertyOptional({ default: 25, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limite?: number;
}

export class MarcaRechazadaResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty() relojSerie!: string;
  @ApiProperty() codigoUsuario!: string;
  @ApiProperty({ description: "Hora local del reloj (YYYY-MM-DD HH:mm:ss)" })
  fechaHora!: string;
  @ApiProperty({ nullable: true, type: String }) motivo!: string | null;
  @ApiProperty({
    nullable: true,
    type: String,
    description: "Equipo de la última sincronización de ese reloj, si se conoce",
  })
  equipo!: string | null;
}

export class MarcasRechazadasPaginadasResponseDto {
  @ApiProperty({ type: [MarcaRechazadaResponseDto] }) datos!: MarcaRechazadaResponseDto[];
  @ApiProperty() total!: number;
  @ApiProperty() pagina!: number;
  @ApiProperty() limite!: number;
  @ApiProperty() totalPaginas!: number;
}

export class MotivoResumenDto {
  @ApiProperty({ nullable: true, type: String }) motivo!: string | null;
  @ApiProperty() total!: number;
}

export class CodigoResumenDto {
  @ApiProperty() codigoUsuario!: string;
  @ApiProperty() total!: number;
  @ApiProperty({ description: "Cuántas se rechazaron por «sin persona» (código sin asignar)" })
  sinPersona!: number;
}

export class ResumenMarcasRechazadasResponseDto {
  @ApiProperty() desde!: string;
  @ApiProperty() hasta!: string;
  @ApiProperty() total!: number;
  @ApiProperty({ type: [MotivoResumenDto] }) porMotivo!: MotivoResumenDto[];
  @ApiProperty({ type: [CodigoResumenDto], description: "Los códigos con más rechazos primero" })
  porCodigo!: CodigoResumenDto[];
}

export class ReprocesarMarcasDto {
  @ApiProperty({ example: "1024" })
  @IsString()
  @IsNotEmpty({ message: "El código es obligatorio." })
  @MaxLength(50)
  codigoUsuario!: string;

  @ApiPropertyOptional({ description: "Limita a un reloj" })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  relojSerie?: string;
}

export class ReprocesarMarcasResponseDto {
  @ApiProperty({ description: "Marcas «sin persona» que volvieron a pendiente" })
  reabiertas!: number;
  @ApiProperty() procesadas!: number;
  @ApiProperty() rechazadas!: number;
  @ApiProperty() enEspera!: number;
}

export class DescartarMarcasDto {
  @ApiProperty({ type: [String] })
  @IsArray()
  @ArrayMinSize(1, { message: "Elija al menos una marca." })
  @ArrayMaxSize(500, { message: "Puede descartar hasta 500 marcas a la vez." })
  @IsUUID("all", { each: true })
  ids!: string[];

  @ApiProperty({ example: "Marcas de prueba (SIM-###)" })
  @IsString()
  @IsNotEmpty({ message: "El motivo es obligatorio." })
  @MaxLength(255)
  motivo!: string;
}

export class DescartarMarcasResponseDto {
  @ApiProperty({ description: "Marcas descartadas (solo las que seguían rechazadas)" })
  descartadas!: number;
}
