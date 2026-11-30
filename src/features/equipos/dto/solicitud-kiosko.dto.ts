import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from "class-validator";
import { EstadoSolicitudKiosko } from "../constants";

export class AprobarSolicitudKioskoDto {
  @ApiProperty({ description: "Kiosko al que se vincula el navegador" })
  @IsUUID("all", { message: "Seleccione un equipo válido." })
  equipoId!: string;

  @ApiPropertyOptional({ description: "Nombre para reconocer la computadora" })
  @IsOptional()
  @IsString()
  @MaxLength(100, { message: "El nombre admite hasta 100 caracteres." })
  nombre?: string;
}

export class RenombrarSolicitudKioskoDto {
  @ApiProperty({ description: "Nombre para reconocer la computadora", example: "PC puerta 1" })
  @Transform(({ value }: { value: unknown }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: "Escriba el nombre del kiosko." })
  @MaxLength(100, { message: "El nombre admite hasta 100 caracteres." })
  nombre!: string;
}

export class EstadoSolicitudKioskoDto {
  @ApiProperty({ description: "Código visible del equipo", example: "KSK-7F3A-92BD" })
  codigo!: string;

  @ApiProperty({ description: "Número del equipo, por orden de llegada («Kiosko 3»)", example: 3 })
  numero!: number;

  @ApiProperty({ description: "1 pendiente, 2 aprobada, 3 rechazada, 4 revocada" })
  estado!: EstadoSolicitudKiosko;
}

export class SolicitudKioskoResponseDto extends EstadoSolicitudKioskoDto {
  @ApiProperty({ description: "ID de la solicitud (UUID)" })
  id!: string;

  @ApiPropertyOptional({ description: "Kiosko vinculado" })
  equipoId?: string | null;

  @ApiPropertyOptional({ description: "Nombre del kiosko vinculado" })
  equipoNombre?: string | null;

  @ApiPropertyOptional({ description: "Nombre dado a la computadora" })
  nombre?: string | null;

  @ApiProperty({ description: "Hoy funciona como kiosko (no fue reemplazada ni desactivada)" })
  vigente!: boolean;

  @ApiPropertyOptional()
  ubicacion?: string | null;

  @ApiPropertyOptional()
  proposito?: string | null;

  @ApiPropertyOptional()
  usuariosPermitidos?: string | null;

  @ApiPropertyOptional({ description: "Último uso del kiosko vinculado" })
  ultimoAcceso?: string | null;

  @ApiProperty({ description: "Primera solicitud (ISO-8601)" })
  solicitadoEn!: string;

  @ApiProperty({ description: "Última vez que el equipo consultó (ISO-8601)" })
  ultimaConsultaEn!: string;

  @ApiPropertyOptional({ description: "Fecha de resolución (ISO-8601)" })
  resueltoEn?: string | null;
}
