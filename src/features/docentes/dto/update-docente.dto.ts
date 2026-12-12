import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, IsString, Matches, MaxLength } from "class-validator";
import {
  ESTADOS_DOCENTE,
  type EstadoDocente,
  JORNADAS_HORAS,
  type JornadaHoras,
  type TipoContrato,
} from "../constants";

export class UpdateDocenteDto {
  @ApiPropertyOptional({
    description: "Especialidad pedagógica o materia principal",
    example: "Matemáticas y Física",
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  especialidad?: string;

  @ApiPropertyOptional({
    description: "Título profesional",
    example: "Licenciado en Educación Secundaria",
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  tituloProfesional?: string;

  @ApiPropertyOptional({
    description: "Colegios o instituciones donde enseñó antes de este colegio",
    example: "I.E. San Ramón (2020–2023), I.E. Santa Isabel (2024–2025)",
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  colegiosAnteriores?: string;

  @ApiPropertyOptional({ description: "Celular de contacto", example: "987654321" })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  celular?: string;

  @ApiPropertyOptional({ description: "Teléfono fijo o alterno", example: "067-451234" })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefono?: string;

  @ApiPropertyOptional({ description: "Correo electrónico", example: "docente@colegio.edu.pe" })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  correo?: string;

  @ApiPropertyOptional({ description: "Fecha de nacimiento (YYYY-MM-DD)", example: "1988-05-14" })
  @IsOptional()
  @Matches(/^(\d{4}-\d{2}-\d{2})?$/, {
    message: "La fecha de nacimiento debe tener formato YYYY-MM-DD.",
  })
  fechaNacimiento?: string;

  @ApiPropertyOptional({ description: "Dirección domiciliaria", example: "Jr. Bolognesi 245" })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  direccion?: string;

  @ApiPropertyOptional({ description: "Distrito de residencia", example: "Lircay" })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  distrito?: string;

  @ApiPropertyOptional({
    description: "URL de la foto de perfil del docente",
    example: "https://ejemplo.com/fotos/docente.jpg",
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  fotoUrl?: string;

  @ApiPropertyOptional({
    description: "Régimen laboral",
    example: "nombrado",
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  tipoContrato?: TipoContrato;

  @ApiPropertyOptional({
    description: "Jornada laboral en horas (20, 24, 30 o 40)",
    enum: JORNADAS_HORAS,
    example: 30,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsIn(JORNADAS_HORAS)
  jornadaHoras?: JornadaHoras;

  @ApiPropertyOptional({
    description: "Fecha de ingreso institucional (YYYY-MM-DD)",
    example: "2026-03-01",
  })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: "La fecha de ingreso debe tener formato YYYY-MM-DD.",
  })
  fechaIngreso?: string;

  @ApiPropertyOptional({
    description: "Fecha de cese o desvinculación (YYYY-MM-DD)",
    example: "2026-12-31",
  })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: "La fecha de cese debe tener formato YYYY-MM-DD.",
  })
  fechaCese?: string;

  @ApiPropertyOptional({
    description: "Estado administrativo del docente",
    enum: ESTADOS_DOCENTE,
    example: "activo",
  })
  @IsOptional()
  @IsIn(ESTADOS_DOCENTE)
  estado?: EstadoDocente;

  @ApiPropertyOptional({
    description: "URL o ruta de la firma digitalizada",
    example: "https://ejemplo.com/firmas/doc015.png",
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  firmaUrl?: string;

  @ApiPropertyOptional({
    description: "Motivo justificatorio para auditoría",
    example: "Actualización de especialidad y jornada por reasignación académica",
  })
  @IsOptional()
  @IsString()
  motivo?: string;
}
