import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsUUID, Matches, MaxLength } from "class-validator";

export class AutorizarBimestreDto {
  @ApiProperty({ description: "ID del bimestre cerrado" })
  @IsUUID()
  periodoId!: string;

  @ApiProperty({ example: "Corregir marcaciones de la semana 8", maxLength: 500 })
  @IsString({ message: "Indique el motivo de la autorización." })
  @IsNotEmpty({ message: "Indique el motivo de la autorización." })
  @MaxLength(500)
  motivo!: string;

  @ApiProperty({ example: "2027-05-20", description: "Último día en que se puede modificar" })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: "La fecha límite debe tener el formato AAAA-MM-DD." })
  vigenteHasta!: string;
}
