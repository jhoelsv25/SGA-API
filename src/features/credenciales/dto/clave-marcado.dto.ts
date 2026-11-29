import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, Matches } from "class-validator";
import { CREDENCIAL_MESSAGES } from "../constants";

export class AsignarClaveMarcadoDto {
  @ApiPropertyOptional({
    description: "Código de 3 o 4 cifras; vacío conserva el actual o genera uno",
    example: "4821",
  })
  @IsOptional()
  @Matches(/^\d{3,4}$/, { message: CREDENCIAL_MESSAGES.CODIGO_INVALIDO })
  codigo?: string;

  @ApiPropertyOptional({
    description: "Verificación de 1 o 2 caracteres sin espacios; vacío genera una",
    example: "L",
  })
  @IsOptional()
  @Matches(/^\S{1,2}$/, { message: CREDENCIAL_MESSAGES.VERIFICACION_INVALIDA })
  verificacion?: string;
}

export class ClaveMarcadoDto {
  @ApiProperty() codigo!: string;
  @ApiProperty({ description: "Se muestra una sola vez" }) verificacion!: string;
}

export class ClaveGeneradaDto extends ClaveMarcadoDto {
  @ApiProperty() personaId!: string;
  @ApiProperty() documento!: string;
  @ApiProperty() nombreCompleto!: string;
}

export class GeneracionClavesResponseDto {
  @ApiProperty({ type: [ClaveGeneradaDto] }) generadas!: ClaveGeneradaDto[];
  @ApiProperty({ description: "Personal sin carné activo, que aún no recibe código" })
  sinCarne!: number;
}
