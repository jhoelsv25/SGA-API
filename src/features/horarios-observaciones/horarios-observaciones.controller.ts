import { Body, Controller, Get, Param, ParseUUIDPipe, Post, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import {
  CrearObservacionHorarioDto,
  ObservacionesHorarioQueryDto,
  ObservacionHorarioResponseDto,
  type PaginatedObservacionesHorarioResponse,
} from "./dto";
import { HorariosObservacionesService } from "./horarios-observaciones.service";

@ApiTags("Horarios - Observaciones")
@ApiBearerAuth()
@Controller("horarios")
export class HorariosObservacionesController {
  constructor(private readonly service: HorariosObservacionesService) {}

  @Get("seccion/:seccionId/observaciones")
  @ApiOperation({
    summary: "Listar histórico paginado y filtrable de notas y observaciones de una sección",
  })
  @ApiParam({ name: "seccionId", description: "UUID de la sección escolar" })
  @ApiResponse({
    status: 200,
    description: "Histórico paginado de observaciones del horario",
  })
  async listar(
    @Param("seccionId", ParseUUIDPipe) seccionId: string,
    @Query() query: ObservacionesHorarioQueryDto,
  ): Promise<PaginatedObservacionesHorarioResponse> {
    return this.service.listarPorSeccion(seccionId, query);
  }

  @Get("docente/:docenteId/observaciones")
  @ApiOperation({
    summary: "Listar histórico paginado y filtrable de notas y observaciones de un docente",
  })
  @ApiParam({ name: "docenteId", description: "UUID del docente" })
  @ApiResponse({
    status: 200,
    description: "Histórico paginado de observaciones del horario del docente",
  })
  async listarPorDocente(
    @Param("docenteId", ParseUUIDPipe) docenteId: string,
    @Query() query: ObservacionesHorarioQueryDto,
  ): Promise<PaginatedObservacionesHorarioResponse> {
    return this.service.listarPorDocente(docenteId, query);
  }

  @Post("seccion/:seccionId/observaciones")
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
