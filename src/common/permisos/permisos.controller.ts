import { Controller, Get } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import type { AuthenticatedUser } from "../../features/auth/interfaces/jwt-payload.interface";
import { CurrentUser } from "../decorators";
import { PermisosService } from "./permisos.service";

@ApiTags("Permisos")
@ApiBearerAuth()
@Controller("permisos")
export class PermisosController {
  constructor(private readonly permisos: PermisosService) {}

  @Get("mios")
  @ApiOperation({ summary: "Permisos del rol activo" })
  async mios(@CurrentUser() usuario: AuthenticatedUser): Promise<{ permisos: string[] }> {
    return { permisos: await this.permisos.delRol(usuario.role) };
  }
}
