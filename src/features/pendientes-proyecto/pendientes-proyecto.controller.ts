import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser, MenuAccess } from "@/common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { MENU_PENDIENTES_PROYECTO } from "./constants";
import { CreatePendienteDto, UpdatePendienteDto } from "./dto";
import { PendientesProyectoService } from "./pendientes-proyecto.service";

@ApiTags("Proyecto - Pendientes (temporal)")
@ApiBearerAuth()
@MenuAccess(MENU_PENDIENTES_PROYECTO)
@Controller("pendientes-proyecto")
export class PendientesProyectoController {
  constructor(private readonly service: PendientesProyectoService) {}

  @Get()
  @ApiOperation({ summary: "Listar los pendientes del proyecto" })
  listar() {
    return this.service.listar();
  }

  @Post()
  @ApiOperation({ summary: "Anotar un pendiente" })
  crear(
    @Body() dto: CreatePendienteDto,
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ) {
    return this.service.crear(dto, user.id, client.ip);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Editar un pendiente o cambiar su estado" })
  actualizar(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdatePendienteDto,
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ) {
    return this.service.actualizar(id, dto, user.id, client.ip);
  }
}
