import { ApiProperty } from "@nestjs/swagger";
import { IsString, Matches } from "class-validator";
import { MENSAJES_MARCACION } from "../constants";

export class IdentificarKioskoDto {
  @ApiProperty({ description: "Código de marcado de 3 o 4 cifras", example: "4821" })
  @IsString({ message: MENSAJES_MARCACION.CODIGO_DE_MARCADO_INCORRECTO })
  @Matches(/^\d{3,4}$/, { message: MENSAJES_MARCACION.CODIGO_DE_MARCADO_INCORRECTO })
  codigo!: string;
}

export class IdentificacionKioskoResponseDto {
  @ApiProperty() nombreCompleto!: string;
  @ApiProperty({ description: "Docente o Personal" }) funcion!: string;
  @ApiProperty({ nullable: true, type: String }) fotoUrl!: string | null;
  @ApiProperty({ description: "Caracteres que tiene su verificación" })
  longitudVerificacion!: number;
}
