import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class SolicitarEquipoAgenteDto {
  @ApiProperty({ example: "biometrico", description: "Nombre de usuario (cuenta de servicio)" })
  @IsString()
  @IsNotEmpty({ message: "La cuenta es obligatoria." })
  @MaxLength(50)
  cuenta!: string;

  @ApiProperty({ description: "Huella única del equipo (hash)", maxLength: 128 })
  @IsString()
  @IsNotEmpty({ message: "equipoHash es obligatorio." })
  @MaxLength(128)
  equipoHash!: string;

  @ApiProperty({ example: "PC-RELOJ-SECRETARIA", description: "Nombre del equipo" })
  @IsString()
  @IsNotEmpty({ message: "El nombre del equipo es obligatorio." })
  @MaxLength(100)
  nombre!: string;

  @ApiProperty({
    example: "Windows",
    description: "Plataforma que reporta el programa (informativa)",
  })
  @IsString()
  @IsNotEmpty({ message: "La plataforma es obligatoria." })
  @MaxLength(50)
  plataforma!: string;
}

export class EstadoEquipoAgenteQueryDto {
  @ApiProperty({ example: "biometrico" })
  @IsString()
  @IsNotEmpty({ message: "La cuenta es obligatoria." })
  @MaxLength(50)
  cuenta!: string;

  @ApiProperty({ maxLength: 128 })
  @IsString()
  @IsNotEmpty({ message: "equipoHash es obligatorio." })
  @MaxLength(128)
  equipoHash!: string;
}

export class EstadoEquipoAgenteResponseDto {
  @ApiProperty({ enum: ["pendiente", "aprobado", "rechazado", "revocado"] })
  estado!: "pendiente" | "aprobado" | "rechazado" | "revocado";

  @ApiProperty({
    nullable: true,
    type: String,
    description: "Fecha límite de la aprobación (ISO-8601 UTC) o null si no vence",
  })
  vigenteHasta!: string | null;
}
