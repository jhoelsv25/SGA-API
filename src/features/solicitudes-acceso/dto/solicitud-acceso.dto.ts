import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsIn, IsOptional, IsString, MaxLength } from "class-validator";
import {
  ESTADOS_SOLICITUD_ACCESO,
  TIPOS_SOLICITUD_ACCESO,
  type EstadoSolicitudAcceso,
  type TipoSolicitudAcceso,
} from "../constants";

export class ListarSolicitudesAccesoDto {
  @ApiPropertyOptional({ enum: ESTADOS_SOLICITUD_ACCESO })
  @IsOptional()
  @IsIn(ESTADOS_SOLICITUD_ACCESO, { message: "El estado de la solicitud no es válido." })
  estado?: EstadoSolicitudAcceso;

  @ApiPropertyOptional({ enum: TIPOS_SOLICITUD_ACCESO })
  @IsOptional()
  @IsIn(TIPOS_SOLICITUD_ACCESO, { message: "El tipo de solicitud no es válido." })
  tipo?: TipoSolicitudAcceso;
}

export class ResolverSolicitudAccesoDto {
  @ApiProperty({ enum: ["atendida", "rechazada"] })
  @IsIn(["atendida", "rechazada"], {
    message: "La resolución debe ser 'atendida' o 'rechazada'.",
  })
  estado!: "atendida" | "rechazada";

  @ApiPropertyOptional({ maxLength: 300 })
  @IsOptional()
  @IsString()
  @MaxLength(300, { message: "La observación no puede exceder 300 caracteres." })
  observacion?: string;
}
