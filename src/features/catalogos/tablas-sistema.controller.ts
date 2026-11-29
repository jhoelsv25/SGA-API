import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser, MenuAccess } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { MENUS_TABLAS } from "./constants";
import { ActualizarValorDto, CrearValorDto } from "./dto";
import { TablasSistemaService } from "./tablas-sistema.service";

/** Administración (RF-026). El servicio comprueba además la opción de cada tabla y el rol. */
@ApiTags("Tablas del sistema")
@ApiBearerAuth()
@MenuAccess(MENUS_TABLAS)
@Controller("tablas-sistema")
export class TablasSistemaController {
  constructor(private readonly service: TablasSistemaService) {}

  @Get(":slug")
  @ApiOperation({ summary: "Una tabla del sistema con todos sus valores" })
  consultar(@Param("slug") slug: string, @CurrentUser() usuario: AuthenticatedUser) {
    return this.service.consultar(slug, usuario);
  }

  @Post(":slug/valores")
  @ApiOperation({ summary: "Registrar un valor" })
  crear(
    @Param("slug") slug: string,
    @Body() dto: CrearValorDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ) {
    return this.service.crear(slug, dto, usuario, client.ip);
  }

  @Patch(":slug/valores/:id")
  @ApiOperation({ summary: "Cambiar, dar de baja o reactivar un valor" })
  actualizar(
    @Param("slug") slug: string,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ActualizarValorDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ) {
    return this.service.actualizar(slug, id, dto, usuario, client.ip);
  }
}
