import { Transform } from "class-transformer";
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  Length,
  Matches,
} from "class-validator";

export const IMAGENES_AVISO_PORTAL = [
  "/assets/portada/slide-1.jpg",
  "/assets/portada/slide-2.jpg",
  "/assets/portada/futbol-c-slide.jpg",
  "/assets/portada/noticia-1.jpg",
  "/assets/portada/noticia-2.jpg",
] as const;

function recortar({ value }: { value: unknown }): unknown {
  return typeof value === "string" ? value.trim() : value;
}

export class GuardarAvisoPortalDto {
  @Transform(recortar)
  @IsString()
  @Length(1, 80)
  etiqueta!: string;

  @Transform(recortar)
  @IsString()
  @Length(1, 160)
  titulo!: string;

  @Transform(recortar)
  @IsString()
  @Length(1, 1800)
  mensaje!: string;

  @IsOptional()
  @Transform(recortar)
  @IsString()
  @Length(1, 120)
  subtitulo?: string | null;

  @IsArray()
  @ArrayMaxSize(8)
  @IsString({ each: true })
  @Length(1, 300, { each: true })
  puntos!: string[];

  @IsOptional()
  @Transform(recortar)
  @IsString()
  @Length(1, 500)
  nota?: string | null;

  @IsBoolean()
  mostrarContacto!: boolean;

  @IsOptional()
  @IsIn(IMAGENES_AVISO_PORTAL)
  imagen?: (typeof IMAGENES_AVISO_PORTAL)[number] | null;

  @IsOptional()
  @Transform(recortar)
  @IsString()
  @Length(1, 80)
  accionTexto?: string | null;

  @IsOptional()
  @Transform(recortar)
  @IsString()
  @Length(1, 500)
  accionUrl?: string | null;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  desde!: string;

  @IsOptional()
  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  hasta?: string | null;

  @IsBoolean()
  activo!: boolean;
}
