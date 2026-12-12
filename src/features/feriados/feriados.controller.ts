import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiProperty, ApiQuery, ApiTags } from "@nestjs/swagger";
import { IsString, MaxLength, MinLength } from "class-validator";
import { ClientInfo, type ClientInfoData, CurrentUser, MenuAccess } from "../../common/decorators";
import { MENU_CALENDARIO } from "../../common/constants/menu-rutas.constants";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { FeriadosService } from "./feriados.service";

export class BajaFeriadoDto {
  @ApiProperty({ example: "El Gobierno trasladó el feriado" })
  @IsString()
  @MinLength(3)
  @MaxLength(500)
  motivo!: string;
}

@ApiTags("Feriados")
@ApiBearerAuth()
@Controller("feriados")
export class FeriadosController {
  constructor(private readonly service: FeriadosService) {}

  @Get()
  @MenuAccess(MENU_CALENDARIO)
  @ApiOperation({ summary: "Feriados nacionales de un año, vigentes y dados de baja" })
  @ApiQuery({ name: "anio", required: true, example: 2027 })
  listar(@Query("anio") anio: string) {
    return this.service.listar(Number(anio));
  }

  @Patch(":id/baja")
  @MenuAccess(MENU_CALENDARIO)
  @ApiOperation({ summary: "Dar de baja un feriado (también en los calendarios no cerrados)" })
  darDeBaja(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: BajaFeriadoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() cliente: ClientInfoData,
  ) {
    return this.service.darDeBaja(id, dto.motivo, usuario.id, cliente.ip);
  }

  @Patch(":id/reactivar")
  @MenuAccess(MENU_CALENDARIO)
  @ApiOperation({ summary: "Reactivar un feriado dado de baja" })
  reactivar(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() cliente: ClientInfoData,
  ) {
    return this.service.reactivar(id, usuario.id, cliente.ip);
  }
}
