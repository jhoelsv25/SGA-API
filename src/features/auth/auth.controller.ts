import { Permiso } from "../../common/permisos";
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Optional,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from "@nestjs/common";
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import type { Request, Response } from "express";
import { crearCsrfUtils } from "../../config";
import {
  ClientInfo,
  type ClientInfoData,
  CurrentUser,
  ExtractRefreshToken,
  ExtractToken,
  Public,
} from "../../common/decorators";
import { AuthService } from "./auth.service";
import { AuthResponseDto } from "./dto/auth-response.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { ForgotPasswordDto } from "./dto/forgot-password.dto";
import { ImpersonateDto } from "./dto/impersonate.dto";
import { LoginDto } from "./dto/login.dto";
import { SwitchRoleDto } from "./dto/switch-role.dto";
import type { AuthenticatedUser } from "./interfaces/jwt-payload.interface";
import { SessionService } from "./services";
import { clearAuthCookie, setAuthCookie } from "./utils";
import { LIMITE_ACCESO } from "./utils/limite-acceso.util";

@ApiTags("Autenticación")
@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Optional() private readonly sessionService?: SessionService,
  ) {}

  private async emitirCookiesSesion(params: {
    res: Response;
    result: AuthResponseDto;
    rememberMe?: boolean;
    client?: ClientInfoData;
  }): Promise<void> {
    const { res, result, rememberMe = false, client } = params;
    let refreshToken: string | undefined;

    if (this.sessionService && result.accessToken && result.user?.id) {
      const payload = this.sessionService.verifyAccessToken(result.accessToken);
      refreshToken = this.sessionService.generateRefreshToken(payload, rememberMe);
      await this.sessionService.recordSession({
        userId: result.user.id,
        token: refreshToken,
        rememberMe,
        ipAddress: client?.ip,
        userAgent: client?.userAgent,
      });
    }

    setAuthCookie({ res, token: result.accessToken, refreshToken, rememberMe });
  }

  @Public()
  @Get("csrf-token")
  @ApiOperation({ summary: "Obtener token CSRF para peticiones mutantes con cookies HttpOnly" })
  @ApiResponse({ status: 200, description: "Token CSRF emitido" })
  obtenerCsrfToken(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): { csrfToken: string } {
    const csrfToken = req.csrfToken
      ? req.csrfToken()
      : crearCsrfUtils().generateCsrfToken(req, res);
    res.setHeader("x-csrf-token", csrfToken);
    return { csrfToken };
  }

  @Public()
  @Throttle(LIMITE_ACCESO)
  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Iniciar sesión en el sistema SGA" })
  @ApiResponse({
    status: 200,
    description: "Credenciales válidas, sesión iniciada",
    type: AuthResponseDto,
  })
  @ApiResponse({ status: 401, description: "Credenciales incorrectas o cuenta bloqueada" })
  async login(
    @Body() dto: LoginDto,
    @ClientInfo() client: ClientInfoData,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const result = await this.authService.login(dto, client.ip, client.userAgent);
    await this.emitirCookiesSesion({
      res,
      result,
      rememberMe: dto.rememberMe,
      client,
    });
    return result;
  }

  @Get("check-token")
  @ApiBearerAuth()
  @ApiCookieAuth()
  @ApiOperation({ summary: "Verificar validez del token y obtener rol del usuario actual" })
  @ApiResponse({
    status: 200,
    description: "Token válido, datos de usuario y módulos retornados",
    type: AuthResponseDto,
  })
  @ApiResponse({ status: 401, description: "Sesión inválida o expirada" })
  async checkToken(@CurrentUser() user: AuthenticatedUser): Promise<AuthResponseDto> {
    if (user.impersonatedBy) {
      return this.authService.checkToken(user.id, user.roleId, user.impersonatedBy);
    }
    return this.authService.checkToken(user.id, user.roleId);
  }

  @Post("impersonate")
  @Permiso("permiso.usuarios.simular")
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiCookieAuth()
  @ApiOperation({
    summary: "Ingresar en modo vista simulada como otro usuario (solo Administrador / Soporte TI)",
  })
  @ApiResponse({
    status: 200,
    description: "Vista simulada iniciada; se emite un token con el usuario destino",
    type: AuthResponseDto,
  })
  @ApiResponse({ status: 403, description: "Solo Administrador o Soporte TI están autorizados" })
  async impersonate(
    @CurrentUser() user: AuthenticatedUser,
    @ExtractToken() token: string | undefined,
    @Body() dto: ImpersonateDto,
    @ClientInfo() client: ClientInfoData,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const result = await this.authService.impersonate(
      user,
      dto,
      token,
      client.ip,
      client.userAgent,
    );
    await this.emitirCookiesSesion({ res, result, rememberMe: false, client });
    return result;
  }

  @Post("stop-impersonate")
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiCookieAuth()
  @ApiOperation({
    summary:
      "Salir de la vista simulada y restaurar la sesión original de Administrador / Soporte TI",
  })
  @ApiResponse({
    status: 200,
    description: "Sesión administradora restaurada",
    type: AuthResponseDto,
  })
  async stopImpersonate(
    @CurrentUser() user: AuthenticatedUser,
    @ExtractToken() token: string | undefined,
    @ClientInfo() client: ClientInfoData,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const result = await this.authService.stopImpersonate(user, token, client.ip, client.userAgent);
    await this.emitirCookiesSesion({ res, result, rememberMe: false, client });
    return result;
  }

  @Post("switch-role")
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiCookieAuth()
  @ApiOperation({
    summary: "Elegir el rol al iniciar sesión o cambiarlo dentro del sistema",
  })
  @ApiResponse({
    status: 200,
    description: "Rol cambiado; se emite un token nuevo con el rol elegido",
    type: AuthResponseDto,
  })
  @ApiResponse({
    status: 403,
    description: "No tiene ese rol, o la sesión es una vista simulada",
  })
  async switchRole(
    @CurrentUser() user: AuthenticatedUser,
    @ExtractToken() token: string | undefined,
    @Body() dto: SwitchRoleDto,
    @ClientInfo() client: ClientInfoData,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const result = await this.authService.switchRole(
      user.id,
      dto,
      user,
      token,
      client.ip,
      client.userAgent,
    );
    await this.emitirCookiesSesion({ res, result, rememberMe: user.recordar, client });
    return result;
  }

  @Get("logout")
  @ApiBearerAuth()
  @ApiCookieAuth()
  @ApiOperation({ summary: "Cerrar sesión e invalidar cookie/token" })
  @ApiResponse({ status: 200, description: "Sesión cerrada con éxito" })
  async logout(
    @ExtractToken() token: string | undefined,
    @Res({ passthrough: true }) res: Response,
    @ClientInfo() client?: ClientInfoData,
    @ExtractRefreshToken() refreshToken?: string,
  ): Promise<{ message: string }> {
    if (token) {
      if (client?.ip) {
        await this.authService.logout(token, client.ip);
      } else {
        await this.authService.logout(token);
      }
    }
    if (refreshToken && refreshToken !== token) {
      if (client?.ip) {
        await this.authService.logout(refreshToken, client.ip);
      } else {
        await this.authService.logout(refreshToken);
      }
    }

    clearAuthCookie(res);
    return { message: "Sesión cerrada correctamente" };
  }

  @Public()
  @Get("refresh-token")
  @ApiOperation({ summary: "Renovar sesión silenciosamente utilizando cookie o token previo" })
  @ApiResponse({
    status: 200,
    description: "Token renovado con éxito",
    type: AuthResponseDto,
  })
  @ApiResponse({ status: 401, description: "Token inválido o expirado" })
  async refreshToken(
    @ExtractRefreshToken() token: string | undefined,
    @ClientInfo() client: ClientInfoData,
    @Res({ passthrough: true }) res: Response,
    @ExtractToken() accessToken?: string,
  ): Promise<AuthResponseDto> {
    if (!token) {
      throw new UnauthorizedException("No se proporcionó token para renovación de sesión");
    }

    const result = await this.authService.refreshToken(token, client.ip, client.userAgent);
    if (accessToken && accessToken !== token && this.sessionService) {
      await this.sessionService.revokeSession(accessToken);
    }

    const rememberMe =
      this.sessionService && result.accessToken
        ? this.sessionService.verifyAccessToken(result.accessToken).recordar === true
        : false;
    await this.emitirCookiesSesion({ res, result, rememberMe, client });
    return result;
  }

  @Public()
  @Throttle(LIMITE_ACCESO)
  @Post("forgot-password")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Solicitar recuperación de contraseña verificando identidad" })
  @ApiResponse({ status: 200, description: "Identidad verificada exitosamente" })
  @ApiResponse({ status: 400, description: "Datos incorrectos" })
  async forgotPassword(@Body() dto: ForgotPasswordDto): Promise<{ message: string }> {
    return this.authService.forgotPassword(dto);
  }

  @Post("change-password")
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiCookieAuth()
  @ApiOperation({ summary: "Cambiar contraseña del usuario autenticado" })
  @ApiResponse({ status: 200, description: "Contraseña actualizada exitosamente" })
  @ApiResponse({
    status: 400,
    description: "Contraseña actual incorrecta o nueva no cumple la política",
  })
  async changePassword(
    @CurrentUser() user: AuthenticatedUser,
    @ExtractToken() token: string | undefined,
    @Body() dto: ChangePasswordDto,
  ): Promise<{ message: string }> {
    return this.authService.changePassword(user.id, dto, token);
  }
}
