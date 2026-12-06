import { Body, Controller, Get, HttpCode, Post, Query, UseGuards } from "@nestjs/common";
import { ApiHeader, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, Public } from "../../../common/decorators";
import {
  EstadoEquipoAgenteQueryDto,
  EstadoEquipoAgenteResponseDto,
  ProgramacionResponseDto,
  SincronizacionRelojResponseDto,
  SincronizarBiometricoDto,
  SincronizarBiometricoResponseDto,
  SincronizarUsuariosRelojDto,
  SincronizarUsuariosRelojResponseDto,
  SolicitarEquipoAgenteDto,
} from "../../biometrico/dto";
import {
  BiometricoApiKeyGuard,
  HEADER_BIOMETRICO_KEY,
} from "../../biometrico/guards/biometrico-api-key.guard";
import { BiometricoAgenteService } from "../services/biometrico-agente.service";

@ApiTags("Agente Biométrico (RF-022)")
@ApiHeader({
  name: HEADER_BIOMETRICO_KEY,
  required: true,
  description: "Clave compartida del agente biométrico (BIOMETRICO_API_KEY)",
})
@Public()
@UseGuards(BiometricoApiKeyGuard)
@Controller("biometrico/agente")
export class BiometricoAgenteController {
  constructor(private readonly service: BiometricoAgenteService) {}

  @Get("programacion")
  @ApiOperation({
    summary: "Obtener horas programadas de sincronización para SGA-NET-BIOMETRICO",
  })
  @ApiResponse({ status: 200, type: ProgramacionResponseDto })
  obtenerProgramacion(): Promise<ProgramacionResponseDto> {
    return this.service.obtenerProgramacion();
  }

  @Get("sincronizaciones")
  @ApiOperation({
    summary: "Obtener punto de última sincronización por reloj para SGA-NET-BIOMETRICO",
  })
  @ApiResponse({ status: 200, type: [SincronizacionRelojResponseDto] })
  listarSincronizaciones(): Promise<SincronizacionRelojResponseDto[]> {
    return this.service.listarSincronizaciones();
  }

  @Post("sincronizar")
  @HttpCode(200)
  @ApiOperation({
    summary: "Recibir lote de marcaciones desde SGA-NET-BIOMETRICO y procesar asistencia",
  })
  @ApiResponse({ status: 200, type: SincronizarBiometricoResponseDto })
  sincronizar(@Body() dto: SincronizarBiometricoDto): Promise<SincronizarBiometricoResponseDto> {
    return this.service.sincronizar(dto);
  }

  @Post("usuarios")
  @HttpCode(200)
  @ApiOperation({
    summary:
      "Recibir la foto completa de los usuarios del reloj (solo lectura; sin claves ni huellas)",
  })
  @ApiResponse({ status: 200, type: SincronizarUsuariosRelojResponseDto })
  sincronizarUsuarios(
    @Body() dto: SincronizarUsuariosRelojDto,
  ): Promise<SincronizarUsuariosRelojResponseDto> {
    return this.service.sincronizarUsuarios(dto);
  }

  @Post("equipo/solicitar")
  @HttpCode(200)
  @ApiOperation({
    summary:
      "Solicitar la aprobación del equipo del programa (idempotente por cuenta + equipoHash)",
  })
  @ApiResponse({ status: 200, type: EstadoEquipoAgenteResponseDto })
  @ApiResponse({ status: 403, description: "Cuenta inactiva o eliminada" })
  @ApiResponse({ status: 404, description: "Cuenta inexistente" })
  solicitarEquipo(
    @Body() dto: SolicitarEquipoAgenteDto,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<EstadoEquipoAgenteResponseDto> {
    return this.service.solicitarEquipo(dto, clientInfo.ip);
  }

  @Get("equipo/estado")
  @ApiOperation({
    summary: "Consultar el estado de aprobación del equipo y marcar su último acceso",
  })
  @ApiResponse({ status: 200, type: EstadoEquipoAgenteResponseDto })
  @ApiResponse({ status: 403, description: "Cuenta inactiva o eliminada" })
  @ApiResponse({ status: 404, description: "Cuenta inexistente o equipo sin solicitud" })
  estadoEquipo(@Query() query: EstadoEquipoAgenteQueryDto): Promise<EstadoEquipoAgenteResponseDto> {
    return this.service.estadoEquipo(query.cuenta, query.equipoHash);
  }
}
