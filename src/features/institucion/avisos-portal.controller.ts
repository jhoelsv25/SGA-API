import { Body, Controller, Get, Header, Param, ParseUUIDPipe, Post, Put } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser, Public } from "@/common/decorators";
import { Permiso } from "@/common/permisos";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";
import { AvisosPortalService } from "./avisos-portal.service";
import { GuardarAvisoPortalDto } from "./dto/guardar-aviso-portal.dto";

@ApiTags("Avisos del portal")
@Controller("institucion/avisos-portal")
export class AvisosPortalController {
  constructor(private readonly service: AvisosPortalService) {}

  @Public()
  @Get("vigente")
  @Header("Cache-Control", "no-store")
  async vigente() {
    return { aviso: await this.service.vigente() };
  }

  @Get()
  @Permiso("permiso.institucion.avisos_portal")
  listar() {
    return this.service.listar();
  }

  @Post()
  @Permiso("permiso.institucion.avisos_portal")
  crear(
    @Body() dto: GuardarAvisoPortalDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() cliente: ClientInfoData,
  ) {
    return this.service.guardar(dto, usuario.id, cliente.ip);
  }

  @Put(":id")
  @Permiso("permiso.institucion.avisos_portal")
  actualizar(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: GuardarAvisoPortalDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() cliente: ClientInfoData,
  ) {
    return this.service.guardar(dto, usuario.id, cliente.ip, id);
  }
}
