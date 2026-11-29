import { Body, Controller, Get, HttpCode, Post, UseGuards } from "@nestjs/common";
import { ApiHeader, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Public } from "../../../common/decorators";
import {
  ProgramacionResponseDto,
  SincronizacionRelojResponseDto,
  SincronizarBiometricoDto,
  SincronizarBiometricoResponseDto,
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
}
