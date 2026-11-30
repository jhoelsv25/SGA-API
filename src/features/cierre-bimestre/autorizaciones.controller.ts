import { Permiso } from "../../common/permisos";
import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser, MenuAccess } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { AutorizacionesBimestreService } from "./autorizaciones.service";
import { MENU_AUTORIZACIONES_BIMESTRE, ROL_AUTORIZA_BIMESTRE } from "./constants";
import { AutorizarBimestreDto } from "./dto";

@ApiTags("Autorizaciones de bimestre cerrado")
@ApiBearerAuth()
@Controller("autorizaciones-bimestre")
@MenuAccess(MENU_AUTORIZACIONES_BIMESTRE)
export class AutorizacionesBimestreController {
  constructor(private readonly service: AutorizacionesBimestreService) {}

  @Get()
  @ApiOperation({ summary: "Bimestres cerrados y autorizaciones otorgadas" })
  consultar() {
    return this.service.consultar();
  }

  @Post()
  @Permiso("permiso.bimestre.autorizar")
  @ApiOperation({ summary: "Abrir un bimestre cerrado hasta una fecha (solo el Director)" })
  autorizar(
    @Body() dto: AutorizarBimestreDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() cliente: ClientInfoData,
  ) {
    return this.service.autorizar(dto, usuario.id, cliente.ip);
  }

  @Patch(":id/revocar")
  @Permiso("permiso.bimestre.autorizar")
  @ApiOperation({ summary: "Retirar una autorización antes de que venza (solo el Director)" })
  revocar(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() cliente: ClientInfoData,
  ) {
    return this.service.revocar(id, usuario.id, cliente.ip);
  }
}
