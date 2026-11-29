import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsBoolean,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
} from "class-validator";
import {
  MENSAJES_CONTINGENCIA,
  MENSAJES_SALIDA_REAL,
  MENSAJES_SESION,
  SUSTENTO_SALIDA_MAXIMO,
  type MotivoJustificacion,
} from "../constants";

export class ReemplazoSesionDto {
  @ApiProperty({ description: "Docente que dictará la sesión" })
  @IsUUID()
  docenteId!: string;
}

export class FirmaContingenciaDto {
  @ApiProperty({ enum: ["ingreso", "salida"] })
  @IsIn(["ingreso", "salida"], { message: "Indique si firma el ingreso o la salida." })
  tipo!: "ingreso" | "salida";

  @ApiPropertyOptional({ description: "Tema de la sesión; solo al firmar el ingreso" })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  tema?: string;

  @ApiProperty({ example: "El kiosko del pabellón no enciende" })
  @IsString({ message: MENSAJES_CONTINGENCIA.FALTA_MOTIVO })
  @IsNotEmpty({ message: MENSAJES_CONTINGENCIA.FALTA_MOTIVO })
  @MaxLength(500)
  motivo!: string;
}

export class SalidaRealDto {
  @ApiProperty({ example: "13:25", description: "Hora en que el docente salió del aula" })
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, { message: MENSAJES_SALIDA_REAL.HORA_INVALIDA })
  hora!: string;

  @ApiProperty({ example: "El portero confirma que salió al terminar la clase" })
  @IsString({ message: MENSAJES_SALIDA_REAL.FALTA_SUSTENTO })
  @IsNotEmpty({ message: MENSAJES_SALIDA_REAL.FALTA_SUSTENTO })
  @MaxLength(SUSTENTO_SALIDA_MAXIMO)
  sustento!: string;
}

export class TemaSesionDto {
  @ApiProperty({ example: "Ecuaciones cuadráticas" })
  @IsString({ message: MENSAJES_SESION.FALTA_TEMA })
  @IsNotEmpty({ message: MENSAJES_SESION.FALTA_TEMA })
  @MaxLength(500)
  tema!: string;

  @ApiPropertyOptional({
    description: "Si es true, crea una unidad en borrador en Aula Virtual con el tema",
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  crearEnAulaVirtual?: boolean;
}

export class SugerirTemaDto {
  @ApiPropertyOptional({
    example: "ec cuadraticas",
    description: "Borrador corto o palabras clave del docente para pulir con IA",
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  borrador?: string;
}

export class SolicitarJustificacionDto {
  @ApiProperty({ example: "descanso_medico" })
  @IsString({ message: MENSAJES_SESION.JUSTIFICACION_SIN_MOTIVO })
  @IsNotEmpty({ message: MENSAJES_SESION.JUSTIFICACION_SIN_MOTIVO })
  @MaxLength(30)
  motivo!: MotivoJustificacion;

  @ApiPropertyOptional({ description: "Obligatoria solo con el motivo «Otro»" })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  observacion?: string;

  @ApiPropertyOptional({ description: "Enlace del documento (certificado, constancia)" })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  documentoUrl?: string;
}

export class AprobarJustificacionDto {
  @ApiPropertyOptional({
    description: "Confirma la aprobación aunque supere el tope de permisos personales del año",
  })
  @IsOptional()
  @IsBoolean()
  confirmarTope?: boolean;
}

export class FiltrosBandejaJustificacionesDto {
  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  @MaxLength(30)
  motivo?: MotivoJustificacion;

  @ApiPropertyOptional({ description: "true para ver solo las solicitudes vencidas" })
  @IsOptional()
  @Matches(/^(true|false)$/, { message: "Use true o false." })
  vencidas?: string;
}

export class FiltrosHistorialJustificacionesDto {
  @ApiPropertyOptional({ example: "2028-05-01", description: "Fecha de resolución, desde" })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: "La fecha debe tener el formato AAAA-MM-DD." })
  desde?: string;

  @ApiPropertyOptional({ example: "2028-05-31", description: "Fecha de resolución, hasta" })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: "La fecha debe tener el formato AAAA-MM-DD." })
  hasta?: string;

  @ApiPropertyOptional({ enum: ["aprobada", "rechazada"] })
  @IsOptional()
  @IsIn(["aprobada", "rechazada"])
  estado?: "aprobada" | "rechazada";

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  @MaxLength(30)
  motivo?: MotivoJustificacion;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  docenteId?: string;
}

export class RechazarJustificacionDto {
  @ApiProperty({ example: "No presentó documento" })
  @IsString({ message: MENSAJES_SESION.RECHAZO_SIN_COMENTARIO })
  @IsNotEmpty({ message: MENSAJES_SESION.RECHAZO_SIN_COMENTARIO })
  @MaxLength(500)
  comentario!: string;
}

export class RangoSesionesQueryDto {
  @ApiProperty({ example: "2028-05-10" })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: "La fecha debe tener el formato AAAA-MM-DD." })
  desde!: string;

  @ApiProperty({ example: "2028-07-16" })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: "La fecha debe tener el formato AAAA-MM-DD." })
  hasta!: string;
}
