import { Body, Controller, Get, Patch } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { MiPerfilService, type CambiosPerfil } from "./mi-perfil.service";

@ApiTags("Mi perfil")
@Controller("mi-perfil")
export class MiPerfilController {
  constructor(private readonly service: MiPerfilService) {}

  @Get()
  @ApiOperation({
    summary: "Mis datos de persona, mis fichas y mi cuenta, con lo que puedo editar",
  })
  obtener(@CurrentUser() usuario: AuthenticatedUser) {
    return this.service.obtener(usuario);
  }

  @Patch()
  @ApiOperation({
    summary:
      "Actualizar mis datos; solo los campos que las variables perfil.campos_editables_* permiten",
  })
  actualizar(
    @Body() cambios: CambiosPerfil,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() cliente: ClientInfoData,
  ) {
    return this.service.actualizar(usuario, cambios, cliente.ip);
  }
}
