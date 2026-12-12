import { Permiso } from "../../common/permisos";
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
  ApiConsumes,
} from "@nestjs/swagger";
import { FileInterceptor } from "@nestjs/platform-express";
import { Throttle } from "@nestjs/throttler";
import {
  MENU_JUSTIFICACIONES_SESION,
  MENU_MIS_SESIONES,
  MENU_SESIONES_HOY,
} from "../../common/constants";
import {
  ClientInfo,
  type ClientInfoData,
  CurrentUser,
  MenuAccess,
  Public,
} from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import {
  AprobarJustificacionDto,
  CredencialesKioskoDto,
  DetalleSolicitudJustificacionDto,
  FiltrosBandejaJustificacionesDto,
  FirmaContingenciaDto,
  FirmaSesionResponseDto,
  FirmarIngresoDto,
  MensajeSesionResponseDto,
  MotivoJustificacionDto,
  MiJornadaHoyResponseDto,
  MisSesionesResponseDto,
  PanelSesionesResponseDto,
  RangoSesionesQueryDto,
  RechazarJustificacionDto,
  ReemplazoSesionDto,
  SesionResponseDto,
  SesionesKioskoResponseDto,
  SalidaRealDto,
  SolicitarJustificacionDto,
  SolicitudJustificacionDto,
  SugerirTemaDto,
  SugerirTemaResponseDto,
  TemaSesionDto,
  ComentarSesionDto,
  ComentariosSesionResponseDto,
  FiltrosHistorialJustificacionesDto,
  ResolucionJustificacionDto,
} from "./dto";
import { JUSTIFICACION_ARCHIVO_MAX_BYTES, ROLES_REGISTRAN_SALIDA_REAL } from "./constants";
import { FirmadoPorKiosko, LlaveKiosko } from "../equipos/decorators/llave-kiosko.decorator";
import { SesionesClaseService } from "./sesiones-clase.service";
import { SesionesComentariosService } from "./services/sesiones-comentarios.service";

/** El Director consulta la bandeja pero no aprueba ni rechaza (P-49). */
const ROLES_RESUELVEN_JUSTIFICACION = ["Subdirector", "Administrador"] as const;

@ApiTags("Sesiones de clase")
@Controller("sesiones-clase")
export class SesionesClaseController {
  constructor(
    private readonly service: SesionesClaseService,
    private readonly comentarios: SesionesComentariosService,
  ) {}

  // --- Kiosko de Sesiones (sin sesión de usuario; el equipo firma cada pedido)

  @Public()
  @Post("kiosko/sesiones")
  @HttpCode(200)
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  @FirmadoPorKiosko()
  @ApiOperation({ summary: "Sesiones de hoy del docente (código + PIN)" })
  @ApiResponse({ status: 200, type: SesionesKioskoResponseDto })
  async sesionesEnKiosko(
    @LlaveKiosko() llave: string | undefined,
    @Body() dto: CredencialesKioskoDto,
  ): Promise<SesionesKioskoResponseDto> {
    return this.service.sesionesEnKiosko(llave, dto);
  }

  @Public()
  @Post("kiosko/:id/ingreso")
  @HttpCode(200)
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  @FirmadoPorKiosko()
  @ApiOperation({ summary: "Firmar el ingreso de una sesión con su tema" })
  @ApiResponse({ status: 200, type: FirmaSesionResponseDto })
  async firmarIngreso(
    @LlaveKiosko() llave: string | undefined,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: FirmarIngresoDto,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<FirmaSesionResponseDto> {
    return this.service.firmarIngreso(llave, id, dto, clientInfo.ip);
  }

  @Public()
  @Post("kiosko/:id/salida")
  @HttpCode(200)
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  @FirmadoPorKiosko()
  @ApiOperation({ summary: "Firmar la salida de una sesión" })
  @ApiResponse({ status: 200, type: FirmaSesionResponseDto })
  async firmarSalida(
    @LlaveKiosko() llave: string | undefined,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: CredencialesKioskoDto,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<FirmaSesionResponseDto> {
    return this.service.firmarSalida(llave, id, dto, clientInfo.ip);
  }

  // --- Subdirección

  @Get("hoy")
  @ApiBearerAuth()
  @MenuAccess(MENU_SESIONES_HOY)
  @ApiOperation({ summary: "Panel en vivo de las sesiones de hoy, con alertas" })
  @ApiResponse({ status: 200, type: PanelSesionesResponseDto })
  async panelDeHoy(): Promise<PanelSesionesResponseDto> {
    return this.service.panelDeHoy();
  }

  @Get("semana")
  @ApiBearerAuth()
  @MenuAccess(MENU_SESIONES_HOY)
  @ApiOperation({ summary: "Seguimiento de las sesiones de todo el colegio en un rango de fechas" })
  @ApiResponse({ status: 200, type: PanelSesionesResponseDto })
  async panelDeRango(@Query() query: RangoSesionesQueryDto): Promise<PanelSesionesResponseDto> {
    return this.service.panelDeRango(query.desde, query.hasta);
  }

  @Get("contingencia")
  @ApiBearerAuth()
  @MenuAccess(MENU_SESIONES_HOY)
  @ApiOperation({ summary: "Si mi rol puede firmar por contingencia" })
  async contingenciaDisponible(@CurrentUser() usuario: AuthenticatedUser) {
    return this.service.contingenciaDisponible(usuario);
  }

  @Get("edicion-tema")
  @ApiBearerAuth()
  @MenuAccess(MENU_MIS_SESIONES, MENU_SESIONES_HOY)
  @ApiOperation({ summary: "Si mi rol puede corregir el tema de sesiones terminadas" })
  async edicionTemaDisponible(@CurrentUser() usuario: AuthenticatedUser) {
    return this.service.edicionTemaDisponible(usuario);
  }

  @Post(":id/contingencia")
  @HttpCode(200)
  @ApiBearerAuth()
  @MenuAccess(MENU_SESIONES_HOY)
  @ApiOperation({ summary: "Firmar por el docente cuando el kiosko no funciona (rol habilitado)" })
  @ApiResponse({ status: 200, type: FirmaSesionResponseDto })
  async firmarPorContingencia(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: FirmaContingenciaDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<FirmaSesionResponseDto> {
    return this.service.firmarPorContingencia(id, dto, usuario, clientInfo.ip);
  }

  @Get("sin-salida")
  @ApiBearerAuth()
  @MenuAccess(MENU_SESIONES_HOY)
  @Permiso("permiso.sesiones.salida_real")
  @ApiOperation({ summary: "Sesiones que quedaron sin firma de salida" })
  @ApiResponse({ status: 200, type: [SesionResponseDto] })
  async sesionesSinSalida(): Promise<SesionResponseDto[]> {
    return this.service.sesionesSinSalida();
  }

  @Patch(":id/salida-real")
  @ApiBearerAuth()
  @MenuAccess(MENU_SESIONES_HOY)
  @Permiso("permiso.sesiones.salida_real")
  @ApiOperation({ summary: "Registrar con sustento la hora real de una salida sin firma" })
  @ApiResponse({ status: 200, type: FirmaSesionResponseDto })
  async registrarSalidaReal(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: SalidaRealDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<FirmaSesionResponseDto> {
    return this.service.registrarSalidaReal(id, dto, usuario, clientInfo.ip);
  }

  @Get("justificaciones")
  @ApiBearerAuth()
  @MenuAccess(MENU_JUSTIFICACIONES_SESION)
  @ApiOperation({ summary: "Bandeja de justificaciones por revisar, con antigüedad y filtros" })
  @ApiResponse({ status: 200, type: [SolicitudJustificacionDto] })
  async justificaciones(
    @Query() filtros: FiltrosBandejaJustificacionesDto,
  ): Promise<SolicitudJustificacionDto[]> {
    return this.service.justificacionesSolicitadas(filtros);
  }

  @Get("justificaciones/motivos")
  @ApiBearerAuth()
  @MenuAccess(MENU_MIS_SESIONES, MENU_JUSTIFICACIONES_SESION)
  @ApiOperation({ summary: "Catálogo de motivos de justificación" })
  @ApiResponse({ status: 200, type: [MotivoJustificacionDto] })
  async motivosJustificacion(): Promise<MotivoJustificacionDto[]> {
    return this.service.motivosJustificacion();
  }

  // Debe ir antes de «justificaciones/:id» para que «historial» no se lea como un identificador
  @Get("justificaciones/historial")
  @ApiBearerAuth()
  @MenuAccess(MENU_JUSTIFICACIONES_SESION)
  @ApiOperation({ summary: "Historial de justificaciones resueltas, con quién y con qué rol" })
  @ApiResponse({ status: 200, type: [ResolucionJustificacionDto] })
  async historialJustificaciones(
    @Query() filtros: FiltrosHistorialJustificacionesDto,
  ): Promise<ResolucionJustificacionDto[]> {
    return this.service.historialJustificaciones(filtros);
  }

  @Get("justificaciones/:id")
  @ApiBearerAuth()
  @MenuAccess(MENU_JUSTIFICACIONES_SESION)
  @ApiOperation({ summary: "Detalle de una solicitud, con el contador de permisos personales" })
  @ApiResponse({ status: 200, type: DetalleSolicitudJustificacionDto })
  async detalleJustificacion(
    @Param("id", ParseUUIDPipe) id: string,
  ): Promise<DetalleSolicitudJustificacionDto> {
    return this.service.detalleSolicitud(id);
  }

  @Patch(":id/reemplazo")
  @ApiBearerAuth()
  @MenuAccess(MENU_SESIONES_HOY)
  @ApiOperation({ summary: "Asignar un docente de reemplazo a una sesión sin firmar" })
  @ApiParam({ name: "id", description: "UUID de la sesión" })
  @ApiResponse({ status: 200, type: SesionResponseDto })
  async asignarReemplazo(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ReemplazoSesionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<SesionResponseDto> {
    return this.service.asignarReemplazo(id, dto, usuario.id, clientInfo.ip);
  }

  @Patch(":id/justificacion/aprobar")
  @ApiBearerAuth()
  @MenuAccess(MENU_JUSTIFICACIONES_SESION)
  @Permiso("permiso.sesiones.resolver_justificacion")
  @ApiOperation({ summary: "Aprobar la justificación de una sesión no cumplida" })
  @ApiResponse({ status: 200, type: MensajeSesionResponseDto })
  async aprobarJustificacion(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: AprobarJustificacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<MensajeSesionResponseDto> {
    return this.service.aprobarJustificacion(id, usuario.id, clientInfo.ip, dto, usuario.role);
  }

  @Patch(":id/justificacion/rechazar")
  @ApiBearerAuth()
  @MenuAccess(MENU_JUSTIFICACIONES_SESION)
  @Permiso("permiso.sesiones.resolver_justificacion")
  @ApiOperation({ summary: "Rechazar la justificación con un comentario" })
  @ApiResponse({ status: 200, type: MensajeSesionResponseDto })
  async rechazarJustificacion(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: RechazarJustificacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<MensajeSesionResponseDto> {
    return this.service.rechazarJustificacion(id, dto, usuario.id, clientInfo.ip, usuario.role);
  }

  // --- Docente

  @Get("mi-jornada-hoy")
  @Permiso("permiso.sesiones.firmar")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Sesiones de hoy del docente autenticado para firma rápida en header" })
  @ApiResponse({ status: 200, type: MiJornadaHoyResponseDto })
  async miJornadaHoy(@CurrentUser() usuario: AuthenticatedUser): Promise<MiJornadaHoyResponseDto> {
    return this.service.miJornadaHoy(usuario);
  }

  @Post(":id/ingreso")
  @HttpCode(200)
  @Permiso("permiso.sesiones.firmar")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Firmar ingreso de una sesión desde la web del docente" })
  @ApiResponse({ status: 200, type: FirmaSesionResponseDto })
  async firmarIngresoWeb(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: TemaSesionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<FirmaSesionResponseDto> {
    return this.service.firmarIngresoWeb(id, dto, usuario, clientInfo.ip);
  }

  @Post(":id/sugerir-tema")
  @HttpCode(200)
  @Permiso("permiso.sesiones.firmar")
  @Throttle({ long: { limit: 10, ttl: 60000 } })
  @ApiBearerAuth()
  @ApiOperation({ summary: "Sugerir o pulir el tema de la sesión con IA" })
  @ApiResponse({ status: 200, type: SugerirTemaResponseDto })
  async sugerirTema(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: SugerirTemaDto,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<SugerirTemaResponseDto> {
    return this.service.sugerirTema(id, dto, usuario);
  }

  @Post(":id/salida")
  @HttpCode(200)
  @Permiso("permiso.sesiones.firmar")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Firmar salida de una sesión desde la web del docente" })
  @ApiResponse({ status: 200, type: FirmaSesionResponseDto })
  async firmarSalidaWeb(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<FirmaSesionResponseDto> {
    return this.service.firmarSalidaWeb(id, usuario, clientInfo.ip);
  }

  @Get("mis-sesiones")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Historial de mis sesiones con totales" })
  @ApiResponse({ status: 200, type: MisSesionesResponseDto })
  async misSesiones(
    @Query() query: RangoSesionesQueryDto,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<MisSesionesResponseDto> {
    return this.service.misSesiones(usuario, query);
  }

  @Get(":id/comentarios")
  @ApiBearerAuth()
  @MenuAccess(MENU_MIS_SESIONES, MENU_SESIONES_HOY)
  @ApiOperation({ summary: "Historial de comentarios del seguimiento de una sesión" })
  @ApiResponse({ status: 200, type: ComentariosSesionResponseDto })
  async comentariosDeSesion(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<ComentariosSesionResponseDto> {
    return this.comentarios.listar(id, usuario);
  }

  @Post(":id/comentarios")
  @ApiBearerAuth()
  @MenuAccess(MENU_MIS_SESIONES, MENU_SESIONES_HOY)
  @ApiOperation({
    summary:
      "Dejar un comentario en la sesión: los roles de sesion.roles_comentar_seguimiento y el docente de la sesión",
  })
  @ApiResponse({ status: 201, type: ComentariosSesionResponseDto })
  async comentarSesion(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ComentarSesionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<ComentariosSesionResponseDto> {
    return this.comentarios.comentar(id, dto.texto, usuario, clientInfo.ip);
  }

  @Patch(":id/tema")
  @ApiBearerAuth()
  @MenuAccess(MENU_MIS_SESIONES, MENU_SESIONES_HOY)
  @ApiOperation({
    summary:
      "Corregir el tema: el docente hasta que termine la sesión; los roles de sesion.roles_edicion_tema_cerrado, siempre",
  })
  @ApiResponse({ status: 200, type: SesionResponseDto })
  async corregirTema(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: TemaSesionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<SesionResponseDto> {
    return this.service.corregirTema(id, dto, usuario, clientInfo.ip);
  }

  @Post(":id/justificacion")
  @ApiBearerAuth()
  @MenuAccess(MENU_MIS_SESIONES)
  // Margen sobre el máximo para responder con el mensaje del requerimiento y no con un 413 genérico
  @UseInterceptors(
    FileInterceptor("archivo", {
      limits: { fileSize: JUSTIFICACION_ARCHIVO_MAX_BYTES + 1024 * 1024 },
    }),
  )
  @ApiConsumes("application/json", "multipart/form-data")
  @ApiOperation({ summary: "Solicitar la justificación de una sesión no cumplida" })
  @ApiResponse({ status: 201, type: MensajeSesionResponseDto })
  async solicitarJustificacion(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: SolicitarJustificacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
    @UploadedFile() archivo?: Express.Multer.File,
  ): Promise<MensajeSesionResponseDto> {
    return this.service.solicitarJustificacion(id, dto, usuario, clientInfo.ip, archivo);
  }
}
