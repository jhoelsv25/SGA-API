import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";
import { MENSAJES_COMENTARIOS_SESION } from "../constants";

export class ComentarSesionDto {
  @ApiProperty({ example: "Se vio al grupo muy participativo; revisar la ficha de la unidad." })
  @IsString({ message: MENSAJES_COMENTARIOS_SESION.FALTA_TEXTO })
  @IsNotEmpty({ message: MENSAJES_COMENTARIOS_SESION.FALTA_TEXTO })
  @MaxLength(2000)
  texto!: string;
}

export class ComentarioSesionDto {
  @ApiProperty() id!: string;
  @ApiProperty() usuarioId!: string;
  @ApiProperty() autor!: string;
  @ApiProperty({ description: "Rol con el que comentó" }) rol!: string;
  @ApiProperty() texto!: string;
  @ApiProperty() creadoEn!: string;
}

export class ComentariosSesionResponseDto {
  @ApiProperty({ type: [ComentarioSesionDto] }) comentarios!: ComentarioSesionDto[];
  @ApiProperty({ description: "Si el perfil activo puede dejar un comentario en esta sesión" })
  puedeComentar!: boolean;
}
