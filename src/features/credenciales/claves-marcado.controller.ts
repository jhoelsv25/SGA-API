import { Permiso } from "../../common/permisos";
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { ClavesMarcadoService } from "./claves-marcado.service";
import { AsignarClaveMarcadoDto, ClaveMarcadoDto, GeneracionClavesResponseDto } from "./dto";

@ApiTags("Comunidad - Código de marcado del personal (RF-007)")
@ApiBearerAuth()
@Permiso("permiso.codigos_personal.administrar")
@Controller("credenciales")
export class ClavesMarcadoController {
  constructor(private readonly service: ClavesMarcadoService) {}

  @Post("claves-marcado/generar")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Generar código y verificación del personal que aún no los tiene (solo Soporte TI)",
    description: "La verificación se devuelve una sola vez; después no se puede consultar.",
  })
  @ApiResponse({ status: 200, type: GeneracionClavesResponseDto })
  generar(
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<GeneracionClavesResponseDto> {
    return this.service.generarFaltantes(user.id, clientInfo.ip);
  }

  @Put("personas/:personaId/clave-marcado")
  @ApiOperation({ summary: "Cambiar o restablecer el código y la verificación (solo Soporte TI)" })
  @ApiResponse({ status: 200, type: ClaveMarcadoDto })
  asignar(
    @Param("personaId", ParseUUIDPipe) personaId: string,
    @Body() dto: AsignarClaveMarcadoDto,
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<ClaveMarcadoDto> {
    return this.service.asignar(personaId, dto, user.id, clientInfo.ip);
  }
}
