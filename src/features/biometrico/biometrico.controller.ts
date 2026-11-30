import { Permiso } from "../../common/permisos";
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Put } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { BiometricoService } from "./biometrico.service";
import {
  AsignarCodigoBiometricoDto,
  CodigoBiometricoResponseDto,
  GuardarProgramacionDto,
  ProgramacionResponseDto,
  SincronizacionRelojResponseDto,
} from "./dto";

@ApiTags("Biométrico (RF-022)")
@Controller("biometrico")
export class BiometricoController {
  constructor(private readonly service: BiometricoService) {}

  @Get("personas/:personaId/codigo")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.codigos")
  @ApiOperation({ summary: "Consultar el código biométrico de una persona" })
  @ApiResponse({ status: 200, type: CodigoBiometricoResponseDto })
  async obtenerCodigo(
    @Param("personaId", ParseUUIDPipe) personaId: string,
  ): Promise<CodigoBiometricoResponseDto> {
    return this.service.obtenerCodigo(personaId);
  }

  @Put("personas/:personaId/codigo")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.codigos")
  @ApiOperation({ summary: "Asignar el código biométrico (ID del reloj) a una persona" })
  @ApiResponse({ status: 200, type: CodigoBiometricoResponseDto })
  async asignarCodigo(
    @Param("personaId", ParseUUIDPipe) personaId: string,
    @Body() dto: AsignarCodigoBiometricoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<CodigoBiometricoResponseDto> {
    return this.service.asignarCodigo(personaId, dto, usuario.id, clientInfo.ip);
  }

  @Delete("personas/:personaId/codigo")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.codigos")
  @ApiOperation({ summary: "Quitar el código biométrico de una persona" })
  @ApiResponse({ status: 200, type: CodigoBiometricoResponseDto })
  async quitarCodigo(
    @Param("personaId", ParseUUIDPipe) personaId: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<CodigoBiometricoResponseDto> {
    return this.service.quitarCodigo(personaId, usuario.id, clientInfo.ip);
  }

  @Get("programacion")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.consultar")
  @ApiOperation({ summary: "Horas en que el programa del reloj debe sincronizar" })
  @ApiResponse({ status: 200, type: ProgramacionResponseDto })
  async obtenerProgramacion(): Promise<ProgramacionResponseDto> {
    return this.service.obtenerProgramacion();
  }

  @Put("programacion")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.programar")
  @ApiOperation({ summary: "Guardar las horas de sincronización (reemplaza la lista completa)" })
  @ApiResponse({ status: 200, type: ProgramacionResponseDto })
  async guardarProgramacion(
    @Body() dto: GuardarProgramacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<ProgramacionResponseDto> {
    return this.service.guardarProgramacion(dto, usuario.id, clientInfo.ip);
  }

  @Get("sincronizaciones")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.consultar")
  @ApiOperation({ summary: "Última sincronización de cada reloj" })
  @ApiResponse({ status: 200, type: [SincronizacionRelojResponseDto] })
  async listarSincronizaciones(): Promise<SincronizacionRelojResponseDto[]> {
    return this.service.listarSincronizaciones();
  }
}
