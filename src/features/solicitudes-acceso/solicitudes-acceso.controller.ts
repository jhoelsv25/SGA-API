import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../common/decorators";
import { Permiso } from "../../common/permisos";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { ListarSolicitudesAccesoDto, ResolverSolicitudAccesoDto } from "./dto";
import { SolicitudesAccesoService } from "./solicitudes-acceso.service";

@ApiTags("Comunidad - Solicitudes de acceso")
@ApiBearerAuth()
@Permiso("permiso.accesos.consultar")
@Controller("solicitudes-acceso")
export class SolicitudesAccesoController {
  constructor(private readonly service: SolicitudesAccesoService) {}

  @Get()
  @ApiOperation({ summary: "Listar solicitudes de acceso y credenciales" })
  listar(@Query() query: ListarSolicitudesAccesoDto) {
    return this.service.listar(query);
  }

  @Patch(":id/resolver")
  @ApiOperation({ summary: "Marcar una solicitud de acceso como atendida o rechazada" })
  @ApiParam({ name: "id", description: "UUID de la solicitud" })
  resolver(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ResolverSolicitudAccesoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ) {
    return this.service.resolver(id, dto, usuario, clientInfo?.ip);
  }
}
