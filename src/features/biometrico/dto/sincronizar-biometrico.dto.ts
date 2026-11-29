import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import {
  ArrayMaxSize,
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateNested,
} from "class-validator";

const FORMATO_FECHA_HORA_RELOJ = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/;

export class MarcacionRelojItemDto {
  @ApiProperty({ example: "1024", description: "Código de usuario en el reloj biométrico" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  codigoUsuario!: string;

  @ApiProperty({
    example: "2026-11-29 07:45:12",
    description: "Fecha y hora local del reloj (YYYY-MM-DD HH:mm:ss)",
  })
  @IsString()
  @Matches(FORMATO_FECHA_HORA_RELOJ, {
    message: "fechaHora debe tener el formato YYYY-MM-DD HH:mm:ss.",
  })
  fechaHora!: string;

  @ApiPropertyOptional({
    example: "entrada",
    description: "Tipo reportado por el reloj (opcional)",
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  tipoReloj?: string;
}

export class SincronizarBiometricoDto {
  @ApiProperty({ example: "ZK-2026-001", description: "Número de serie del reloj biométrico" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  relojSerie!: string;

  @ApiPropertyOptional({
    example: "PC-PORTERIA-01",
    description: "Nombre del equipo Windows que ejecuta SGA-NET-BIOMETRICO",
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  equipo?: string;

  @ApiPropertyOptional({
    example: "2026-11-29 08:05:00",
    description:
      "Última marca leída del reloj (YYYY-MM-DD HH:mm:ss). Si se omite, se toma la mayor del lote.",
  })
  @IsOptional()
  @IsString()
  @Matches(FORMATO_FECHA_HORA_RELOJ, {
    message: "ultimaMarca debe tener el formato YYYY-MM-DD HH:mm:ss.",
  })
  ultimaMarca?: string;

  @ApiProperty({
    type: [MarcacionRelojItemDto],
    description: "Lote de marcaciones crudas leídas del reloj (máximo 2000 por petición)",
  })
  @IsArray()
  @ArrayMaxSize(2000)
  @ValidateNested({ each: true })
  @Type(() => MarcacionRelojItemDto)
  marcaciones!: MarcacionRelojItemDto[];
}

export class SincronizarBiometricoResponseDto {
  @ApiProperty({ example: "ZK-2026-001" }) relojSerie!: string;
  @ApiProperty({ example: 15 }) recibidas!: number;
  @ApiProperty({ example: 12 }) insertadas!: number;
  @ApiProperty({ example: 11 }) procesadas!: number;
  @ApiProperty({ example: 1 }) rechazadas!: number;
  @ApiProperty({ example: 0 }) enEspera!: number;
  @ApiPropertyOptional({ example: "2026-11-29 08:05:00", nullable: true })
  ultimaMarca!: string | null;
}
