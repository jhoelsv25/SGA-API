import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { MENU_HORARIOS } from "../../common/constants";
import { ClientInfo, type ClientInfoData, CurrentUser, MenuAccess } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { CrearObservacionHorarioDto, ObservacionHorarioResponseDto } from "./dto";
import { HorariosObservacionesService } from "./horarios-observaciones.service";

@ApiTags("Horarios - Observaciones")
@ApiBearerAuth()
@Controller("horarios")
export class HorariosObservacionesController {
  constructor(private readonly service: HorariosObservacionesService) {}

  @Get("seccion/:seccionId/observaciones")
  @MenuAccess(MENU_HORARIOS)
  @ApiOperation({ summary: "Listar histórico de notas y observaciones del horario de una sección" })
  @ApiParam({ name: "seccionId", description: "UUID de la sección escolar" })
  @ApiResponse({
    status: 200,
    description: "Histórico de observaciones del horario",
    type: [ObservacionHorarioResponseDto],
  })
  async listar(
    @Param("seccionId", ParseUUIDPipe) seccionId: string,
  ): Promise<ObservacionHorarioResponseDto[]> {
    return this.service.listarPorSeccion(seccionId);
  }

  @Post("seccion/:seccionId/observaciones")
  @MenuAccess(MENU_HORARIOS)
  @ApiOperation({
    summary: "Agregar una nota u observación al histórico del horario de una sección o bloque",
  })
  @ApiParam({ name: "seccionId", description: "UUID de la sección escolar" })
  @ApiResponse({
    status: 201,
    description: "Observación registrada en el histórico",
    type: ObservacionHorarioResponseDto,
  })
  async crear(
    @Param("seccionId", ParseUUIDPipe) seccionId: string,
    @Body() dto: CrearObservacionHorarioDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<ObservacionHorarioResponseDto> {
    return this.service.crear(seccionId, dto, usuario, clientInfo.ip);
  }
}
