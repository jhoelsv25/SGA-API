import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from "class-validator";

export const MAX_USUARIOS_RELOJ = 5000;
export const ESTADOS_USUARIO_RELOJ = [
  "coincide",
  "sin_persona",
  "no_coincide",
  "deshabilitado",
  "fuera_del_reloj",
] as const;
export type EstadoUsuarioReloj = (typeof ESTADOS_USUARIO_RELOJ)[number];
export const FILTROS_ESTADO_USUARIO_RELOJ = [
  "todos",
  "sin_persona",
  "persona_sin_reloj",
  "no_coincide",
  "deshabilitado",
  "fuera_del_reloj",
] as const;

/** Un usuario tal como lo lee el programa del reloj. Nunca llegan claves ni huellas. */
export class UsuarioRelojItemDto {
  @ApiProperty({ example: "1024", description: "ID del usuario en el reloj (se recorta a 50)" })
  @IsString()
  codigo!: string;

  @ApiPropertyOptional({ example: "JUAN PEREZ", description: "Se recorta a 100 caracteres" })
  @IsOptional()
  @IsString()
  nombre?: string;

  @ApiPropertyOptional({ example: 0, description: "0 usuario, 3 administrador del reloj" })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(255)
  privilegio?: number;

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  habilitado?: boolean;
}

export class SincronizarUsuariosRelojDto {
  @ApiProperty({ example: "ZK-2026-001", description: "Número de serie del reloj" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  relojSerie!: string;

  @ApiProperty({
    type: [UsuarioRelojItemDto],
    description: `Foto completa del reloj (máximo ${MAX_USUARIOS_RELOJ}). Si llega vacía no se marca a nadie.`,
  })
  @IsArray()
  @ArrayMaxSize(MAX_USUARIOS_RELOJ)
  @ValidateNested({ each: true })
  @Type(() => UsuarioRelojItemDto)
  usuarios!: UsuarioRelojItemDto[];
}

export class SincronizarUsuariosRelojResponseDto {
  @ApiProperty({ description: "Usuarios válidos recibidos (sin vacíos ni repetidos)" })
  recibidos!: number;
  @ApiProperty() nuevos!: number;
  @ApiProperty() actualizados!: number;
  @ApiProperty({ description: "Usuarios que estaban y ya no vinieron (quedan guardados)" })
  yaNoEstan!: number;
}

export class ListarUsuariosRelojQueryDto {
  @ApiPropertyOptional({ description: "Número de serie del reloj" })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  relojSerie?: string;

  @ApiPropertyOptional({ enum: FILTROS_ESTADO_USUARIO_RELOJ, default: "todos" })
  @IsOptional()
  @IsIn(FILTROS_ESTADO_USUARIO_RELOJ)
  estado?: (typeof FILTROS_ESTADO_USUARIO_RELOJ)[number];

  @ApiPropertyOptional({
    description: "Código, nombre del reloj, nombre o documento de la persona",
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MaxLength(100)
  busqueda?: string;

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

export class ResumenUsuariosRelojQueryDto {
  @ApiPropertyOptional({ description: "Número de serie del reloj" })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  relojSerie?: string;
}

export class PersonaDelRelojDto {
  @ApiProperty() id!: string;
  @ApiProperty() nombreCompleto!: string;
  @ApiProperty({ enum: ["docente", "administrativo", "otro"] }) tipo!: string;
}

export class UsuarioRelojResponseDto {
  @ApiProperty({ nullable: true, type: String, description: "Nulo si la fila viene solo del SGA" })
  relojSerie!: string | null;
  @ApiProperty() codigo!: string;
  @ApiProperty({ nullable: true, type: String }) nombreReloj!: string | null;
  @ApiProperty() privilegio!: number;
  @ApiProperty() habilitado!: boolean;
  @ApiProperty() enReloj!: boolean;
  @ApiProperty({ nullable: true, type: String }) vistoEn!: string | null;
  @ApiProperty({ nullable: true, type: PersonaDelRelojDto }) persona!: PersonaDelRelojDto | null;
  @ApiProperty({
    nullable: true,
    type: Number,
    description: "0 a 1; nulo si falta alguno de los dos nombres",
  })
  puntajeNombre!: number | null;
  @ApiProperty({ enum: [...ESTADOS_USUARIO_RELOJ, "persona_sin_reloj"] }) estado!: string;
}

export class UsuariosRelojPaginadosResponseDto {
  @ApiProperty({ type: [UsuarioRelojResponseDto] }) datos!: UsuarioRelojResponseDto[];
  @ApiProperty() total!: number;
  @ApiProperty() pagina!: number;
  @ApiProperty() limite!: number;
  @ApiProperty() totalPaginas!: number;
}

export class ResumenUsuariosRelojResponseDto {
  @ApiProperty({ description: "Usuarios guardados de la foto del reloj" }) totalUsuarios!: number;
  @ApiProperty() coinciden!: number;
  @ApiProperty() sinPersona!: number;
  @ApiProperty() noCoinciden!: number;
  @ApiProperty() deshabilitados!: number;
  @ApiProperty() fueraDelReloj!: number;
  @ApiProperty({ description: "Personas con código que no están en el reloj" })
  personasSinReloj!: number;
  @ApiProperty({ description: "Personal vigente sin código biométrico" })
  personasSinCodigo!: number;
  @ApiProperty({ nullable: true, type: String, description: "Última foto recibida" })
  ultimaLectura!: string | null;
}

export class ListarPersonasSinCodigoQueryDto {
  @ApiPropertyOptional({ description: "Nombre o documento" })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MaxLength(100)
  busqueda?: string;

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

export class PersonaSinCodigoResponseDto {
  @ApiProperty() personaId!: string;
  @ApiProperty() nombreCompleto!: string;
  @ApiProperty() documento!: string;
  @ApiProperty({ enum: ["docente", "administrativo"] }) tipo!: string;
}

export class PersonasSinCodigoPaginadasResponseDto {
  @ApiProperty({ type: [PersonaSinCodigoResponseDto] }) datos!: PersonaSinCodigoResponseDto[];
  @ApiProperty() total!: number;
  @ApiProperty() pagina!: number;
  @ApiProperty() limite!: number;
  @ApiProperty() totalPaginas!: number;
}
