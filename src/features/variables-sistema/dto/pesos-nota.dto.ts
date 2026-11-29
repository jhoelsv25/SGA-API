import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString, Max, Min } from "class-validator";
import { ERROR_MESSAGES } from "../constants";

const PESO = { message: ERROR_MESSAGES.PESO_FUERA_DE_RANGO };

/** Los cuatro pesos viajan juntos: por separado nunca podrían seguir sumando 100 %. */
export class PesosNotaDto {
  @ApiProperty({ example: 40 })
  @IsNumber({}, PESO)
  @Min(0, PESO)
  @Max(100, PESO)
  examen!: number;

  @ApiProperty({ example: 20 })
  @IsNumber({}, PESO)
  @Min(0, PESO)
  @Max(100, PESO)
  cuestionario!: number;

  @ApiProperty({ example: 20 })
  @IsNumber({}, PESO)
  @Min(0, PESO)
  @Max(100, PESO)
  trabajo!: number;

  @ApiProperty({ example: 20 })
  @IsNumber({}, PESO)
  @Min(0, PESO)
  @Max(100, PESO)
  proyecto!: number;

  @ApiProperty({ description: "Motivo del cambio", example: "Acuerdo de dirección" })
  @IsNotEmpty({ message: ERROR_MESSAGES.MOTIVO_REQUERIDO })
  @IsString({ message: ERROR_MESSAGES.MOTIVO_REQUERIDO })
  motivoCambio!: string;
}
