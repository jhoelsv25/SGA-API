import { Permiso } from "../../common/permisos";
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { ESTADOS_EQUIPO_ACCESO, PLATAFORMA_AGENTE_BIOMETRICO } from "../equipos-acceso/constants";
import {
  AutorizarEquipoAccesoDto,
  EquipoAccesoResponseDto,
  MotivoEquipoAccesoDto,
} from "../equipos-acceso/dto";
import { EquiposAccesoService } from "../equipos-acceso/equipos-acceso.service";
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
  constructor(
    private readonly service: BiometricoService,
    private readonly equiposService: EquiposAccesoService,
  ) {}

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

  @Get("equipos")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.equipos")
  @ApiOperation({ summary: "Listar los equipos del programa del reloj (agente biométrico)" })
  @ApiQuery({ name: "estado", required: false, enum: ESTADOS_EQUIPO_ACCESO })
  @ApiResponse({ status: 200, type: [EquipoAccesoResponseDto] })
  listarEquipos(
    @Query("estado", new ParseIntPipe({ optional: true })) estado?: number,
  ): Promise<EquipoAccesoResponseDto[]> {
    return this.equiposService.findAll(
      ESTADOS_EQUIPO_ACCESO.find((e) => e === estado),
      PLATAFORMA_AGENTE_BIOMETRICO,
    );
  }

  @Post("equipos/:id/aprobar")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.equipos")
  @ApiOperation({ summary: "Aprobar un equipo del agente (vigencia opcional)" })
  @ApiResponse({ status: 201, type: EquipoAccesoResponseDto })
  async aprobarEquipo(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: AutorizarEquipoAccesoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<EquipoAccesoResponseDto> {
    await this.equiposService.asegurarEquipoAgente(id);
    return this.equiposService.autorizar(id, usuario.id, dto.vigenteHasta, clientInfo.ip);
  }

  @Post("equipos/:id/rechazar")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.equipos")
  @ApiOperation({ summary: "Rechazar la solicitud de un equipo del agente" })
  @ApiResponse({ status: 201, type: EquipoAccesoResponseDto })
  async rechazarEquipo(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: MotivoEquipoAccesoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<EquipoAccesoResponseDto> {
    await this.equiposService.asegurarEquipoAgente(id);
    return this.equiposService.rechazar(id, usuario.id, dto.motivo, clientInfo.ip);
  }

  @Post("equipos/:id/revocar")
  @ApiBearerAuth()
  @Permiso("permiso.biometrico.equipos")
  @ApiOperation({ summary: "Revocar un equipo aprobado del agente" })
  @ApiResponse({ status: 201, type: EquipoAccesoResponseDto })
  async revocarEquipo(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: MotivoEquipoAccesoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<EquipoAccesoResponseDto> {
    await this.equiposService.asegurarEquipoAgente(id);
    return this.equiposService.revocar(id, usuario.id, dto.motivo, clientInfo.ip);
  }
}
