import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { ESTADOS_PENDIENTE, type EstadoPendiente } from "../constants";

const recortar = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

export class CreatePendienteDto {
  @ApiPropertyOptional({ example: "P-99" })
  @IsOptional()
  @Transform(recortar)
  @IsString({ message: "El código debe ser texto" })
  @MaxLength(20, { message: "El código no puede superar 20 caracteres" })
  codigo?: string;

  @ApiProperty({ example: "Confirmar el formato vigente del reporte" })
  @Transform(recortar)
  @IsString({ message: "El título debe ser texto" })
  @IsNotEmpty({ message: "El título es obligatorio" })
  @MaxLength(200, { message: "El título no puede superar 200 caracteres" })
  titulo!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(recortar)
  @IsString({ message: "El detalle debe ser texto" })
  @MaxLength(2000, { message: "El detalle no puede superar 2000 caracteres" })
  detalle?: string;

  @ApiProperty({ example: "Dirección" })
  @Transform(recortar)
  @IsString({ message: "El responsable debe ser texto" })
  @IsNotEmpty({ message: "Indica de quién depende el pendiente" })
  @MaxLength(100, { message: "El responsable no puede superar 100 caracteres" })
  responsable!: string;
}

export class UpdatePendienteDto {
  @ApiPropertyOptional()
  @IsOptional()
  @Transform(recortar)
  @IsString({ message: "El título debe ser texto" })
  @IsNotEmpty({ message: "El título es obligatorio" })
  @MaxLength(200, { message: "El título no puede superar 200 caracteres" })
  titulo?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(recortar)
  @IsString({ message: "El detalle debe ser texto" })
  @MaxLength(2000, { message: "El detalle no puede superar 2000 caracteres" })
  detalle?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(recortar)
  @IsString({ message: "El responsable debe ser texto" })
  @IsNotEmpty({ message: "Indica de quién depende el pendiente" })
  @MaxLength(100, { message: "El responsable no puede superar 100 caracteres" })
  responsable?: string;

  @ApiPropertyOptional({ enum: ESTADOS_PENDIENTE })
  @IsOptional()
  @IsIn(ESTADOS_PENDIENTE, { message: "El estado no es válido" })
  estado?: EstadoPendiente;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(recortar)
  @IsString({ message: "La respuesta debe ser texto" })
  @MaxLength(2000, { message: "La respuesta no puede superar 2000 caracteres" })
  respuesta?: string;
}
