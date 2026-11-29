import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import {
  ClientInfo,
  type ClientInfoData,
  CurrentUser,
  MenuAccess,
  Public,
} from "../../../common/decorators";
import {
  MENU_CONCILIACION,
  MENU_MARCACION_MANUAL,
  MENU_MARCACIONES_HOY,
} from "../../../common/constants";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { ConciliacionService } from "../conciliacion/conciliacion.service";
import { ControlDiarioService } from "../control-diario.service";
import {
  ControlDiarioQueryDto,
  ControlDiarioResponseDto,
  ControlMensualQueryDto,
  ControlMensualResponseDto,
  IdentificacionKioskoResponseDto,
  IdentificarKioskoDto,
  JustificarMarcacionDto,
  MarcacionKioskoResponseDto,
  MarcacionResponseDto,
  MarcarKioskoDto,
  PanelMarcacionesHoyResponseDto,
  RegistrarMarcacionManualDto,
  ReporteMarcacionesQueryDto,
  ReporteMarcacionesResponseDto,
} from "../dto";
import { MarcacionesService } from "../services/marcaciones.service";
import { BimestreAbierto } from "../../cierre-bimestre/bimestre-abierto.guard";

@ApiTags("Marcaciones")
@Controller("marcaciones")
export class MarcacionesController {
  constructor(
    private readonly service: MarcacionesService,
    private readonly controlService: ControlDiarioService,
    private readonly conciliacionService: ConciliacionService,
  ) {}

  @Public()
  @Post("kiosko")
  @HttpCode(200)
  // Un kiosko atiende a muchos en la puerta, pero el PIN es de 4 dígitos: se limita por IP.
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  @ApiOperation({
    summary: "Marcar entrada o salida en un kiosko autorizado (código + PIN o verificación)",
    description: "El equipo se identifica con el header 'x-kiosk-token'. Usa la hora del servidor.",
  })
  @ApiHeader({ name: "x-kiosk-token", required: true, description: "Token del kiosko autorizado" })
  @ApiResponse({ status: 200, type: MarcacionKioskoResponseDto })
  async marcarEnKiosko(
    @Headers("x-kiosk-token") tokenEquipo: string | undefined,
    @Body() dto: MarcarKioskoDto,
  ): Promise<MarcacionKioskoResponseDto> {
    return this.service.marcarEnKiosko(tokenEquipo, dto);
  }

  @Public()
  @Post("kiosko/identificar")
  @HttpCode(200)
  // El código es corto: se limita por IP igual que el marcado.
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  @ApiOperation({
    summary: "Mostrar de quién es un código de marcado, antes de pedir la verificación",
    description: "Solo en kioskos autorizados (header 'x-kiosk-token').",
  })
  @ApiHeader({ name: "x-kiosk-token", required: true, description: "Token del kiosko autorizado" })
  @ApiResponse({ status: 200, type: IdentificacionKioskoResponseDto })
  async identificarEnKiosko(
    @Headers("x-kiosk-token") tokenEquipo: string | undefined,
    @Body() dto: IdentificarKioskoDto,
  ): Promise<IdentificacionKioskoResponseDto> {
    return this.service.identificarCodigoEnKiosko(tokenEquipo, dto.codigo);
  }

  @BimestreAbierto({ desde: "fecha", hoySiFalta: true })
  @Post("manual")
  @ApiBearerAuth()
  @MenuAccess(MENU_MARCACION_MANUAL)
  @ApiOperation({ summary: "Registrar una marcación manual con hora real y observación" })
  @ApiResponse({ status: 201, type: MarcacionResponseDto })
  async registrarManual(
    @Body() dto: RegistrarMarcacionManualDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<MarcacionResponseDto> {
    return this.service.registrarManual(dto, usuario.id, clientInfo.ip);
  }

  @BimestreAbierto({ entidad: "marcacion", param: "id" })
  @Patch(":id/justificar")
  @ApiBearerAuth()
  @MenuAccess(MENU_MARCACIONES_HOY)
  @ApiOperation({ summary: "Justificar una tardanza o salida anticipada" })
  @ApiParam({ name: "id", description: "UUID de la marcación" })
  @ApiResponse({ status: 200, type: MarcacionResponseDto })
  async justificar(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: JustificarMarcacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<MarcacionResponseDto> {
    return this.service.justificar(id, dto, usuario.id, clientInfo.ip);
  }

  @Get("hoy")
  @ApiBearerAuth()
  @MenuAccess(MENU_MARCACIONES_HOY)
  @ApiOperation({ summary: "Panel en vivo de las marcaciones de hoy" })
  @ApiResponse({ status: 200, type: PanelMarcacionesHoyResponseDto })
  async panelDeHoy(): Promise<PanelMarcacionesHoyResponseDto> {
    return this.service.panelDeHoy();
  }

  @Get("conciliacion")
  @ApiBearerAuth()
  @MenuAccess(MENU_CONCILIACION)
  @ApiOperation({ summary: "Marcas de un día por vía, observaciones y sincronización del reloj" })
  async conciliacion(@Query() query: ControlDiarioQueryDto) {
    return this.conciliacionService.delDia(query.fecha);
  }

  @Get("control-diario")
  @ApiBearerAuth()
  @MenuAccess(MENU_MARCACIONES_HOY)
  @ApiOperation({ summary: "Personal de un día: asistencia, horario esperado y sesiones de clase" })
  @ApiResponse({ status: 200, type: ControlDiarioResponseDto })
  async controlDiario(@Query() query: ControlDiarioQueryDto): Promise<ControlDiarioResponseDto> {
    return this.controlService.delDia(query.fecha);
  }

  @Get("control-diario/:personaId")
  @ApiBearerAuth()
  @MenuAccess(MENU_MARCACIONES_HOY)
  @ApiOperation({ summary: "Historial de un mes de una persona del personal, día por día" })
  @ApiParam({ name: "personaId", description: "UUID de la persona" })
  @ApiResponse({ status: 200, type: ControlMensualResponseDto })
  async controlMensual(
    @Param("personaId", ParseUUIDPipe) personaId: string,
    @Query() query: ControlMensualQueryDto,
  ): Promise<ControlMensualResponseDto> {
    return this.controlService.delMes(personaId, query.mes);
  }

  @Get("reporte")
  @ApiBearerAuth()
  @MenuAccess(MENU_MARCACIONES_HOY)
  @ApiOperation({ summary: "Reporte de marcaciones por fecha, sección y persona (paginado)" })
  @ApiResponse({ status: 200, type: ReporteMarcacionesResponseDto })
  async reporte(
    @Query() query: ReporteMarcacionesQueryDto,
  ): Promise<ReporteMarcacionesResponseDto> {
    return this.service.reporte(query);
  }
}
