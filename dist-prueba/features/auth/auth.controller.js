"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthController", {
    enumerable: true,
    get: function() {
        return AuthController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _throttler = require("@nestjs/throttler");
const _config = require("../../config");
const _decorators = require("../../common/decorators");
const _authservice = require("./auth.service");
const _authresponsedto = require("./dto/auth-response.dto");
const _changepassworddto = require("./dto/change-password.dto");
const _forgotpassworddto = require("./dto/forgot-password.dto");
const _impersonatedto = require("./dto/impersonate.dto");
const _logindto = require("./dto/login.dto");
const _switchroledto = require("./dto/switch-role.dto");
const _services = require("./services");
const _utils = require("./utils");
const _limiteaccesoutil = require("./utils/limite-acceso.util");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let AuthController = class AuthController {
    async emitirCookiesSesion(params) {
        const { res, result, rememberMe = false, client } = params;
        let refreshToken;
        if (this.sessionService && result.accessToken && result.user?.id) {
            const payload = this.sessionService.verifyAccessToken(result.accessToken);
            refreshToken = this.sessionService.generateRefreshToken(payload, rememberMe);
            await this.sessionService.recordSession({
                userId: result.user.id,
                token: refreshToken,
                rememberMe,
                ipAddress: client?.ip,
                userAgent: client?.userAgent
            });
        }
        (0, _utils.setAuthCookie)({
            res,
            token: result.accessToken,
            refreshToken,
            rememberMe
        });
    }
    obtenerCsrfToken(req, res) {
        const csrfToken = req.csrfToken ? req.csrfToken() : (0, _config.crearCsrfUtils)().generateCsrfToken(req, res);
        res.setHeader("x-csrf-token", csrfToken);
        return {
            csrfToken
        };
    }
    async login(dto, client, res) {
        const result = await this.authService.login(dto, client.ip, client.userAgent);
        await this.emitirCookiesSesion({
            res,
            result,
            rememberMe: dto.rememberMe,
            client
        });
        return result;
    }
    async checkToken(user) {
        if (user.impersonatedBy) {
            return this.authService.checkToken(user.id, user.roleId, user.impersonatedBy);
        }
        return this.authService.checkToken(user.id, user.roleId);
    }
    async impersonate(user, token, dto, client, res) {
        const result = await this.authService.impersonate(user, dto, token, client.ip, client.userAgent);
        await this.emitirCookiesSesion({
            res,
            result,
            rememberMe: false,
            client
        });
        return result;
    }
    async stopImpersonate(user, token, client, res) {
        const result = await this.authService.stopImpersonate(user, token, client.ip, client.userAgent);
        await this.emitirCookiesSesion({
            res,
            result,
            rememberMe: false,
            client
        });
        return result;
    }
    async switchRole(user, token, dto, client, res) {
        const result = await this.authService.switchRole(user.id, dto, user, token, client.ip, client.userAgent);
        await this.emitirCookiesSesion({
            res,
            result,
            rememberMe: user.recordar,
            client
        });
        return result;
    }
    async logout(token, res, client, refreshToken) {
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
        (0, _utils.clearAuthCookie)(res);
        return {
            message: "Sesión cerrada correctamente"
        };
    }
    async refreshToken(token, client, res, accessToken) {
        if (!token) {
            throw new _common.UnauthorizedException("No se proporcionó token para renovación de sesión");
        }
        const result = await this.authService.refreshToken(token, client.ip, client.userAgent);
        if (accessToken && accessToken !== token && this.sessionService) {
            await this.sessionService.revokeSession(accessToken);
        }
        const rememberMe = this.sessionService && result.accessToken ? this.sessionService.verifyAccessToken(result.accessToken).recordar === true : false;
        await this.emitirCookiesSesion({
            res,
            result,
            rememberMe,
            client
        });
        return result;
    }
    async forgotPassword(dto) {
        return this.authService.forgotPassword(dto);
    }
    async changePassword(user, token, dto) {
        return this.authService.changePassword(user.id, dto, token);
    }
    constructor(authService, sessionService){
        this.authService = authService;
        this.sessionService = sessionService;
    }
};
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Get)("csrf-token"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener token CSRF para peticiones mutantes con cookies HttpOnly"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Token CSRF emitido"
    }),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Object)
], AuthController.prototype, "obtenerCsrfToken", null);
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _throttler.Throttle)(_limiteaccesoutil.LIMITE_ACCESO),
    (0, _common.Post)("login"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Iniciar sesión en el sistema SGA"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Credenciales válidas, sesión iniciada",
        type: _authresponsedto.AuthResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 401,
        description: "Credenciales incorrectas o cuenta bloqueada"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.ClientInfo)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _logindto.LoginDto === "undefined" ? Object : _logindto.LoginDto,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
_ts_decorate([
    (0, _common.Get)("check-token"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiCookieAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Verificar validez del token y obtener rol del usuario actual"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Token válido, datos de usuario y módulos retornados",
        type: _authresponsedto.AuthResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 401,
        description: "Sesión inválida o expirada"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "checkToken", null);
_ts_decorate([
    (0, _common.Post)("impersonate"),
    (0, _permisos.Permiso)("permiso.usuarios.simular"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiCookieAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Ingresar en modo vista simulada como otro usuario (solo Administrador / Soporte TI)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Vista simulada iniciada; se emite un token con el usuario destino",
        type: _authresponsedto.AuthResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 403,
        description: "Solo Administrador o Soporte TI están autorizados"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _decorators.ExtractToken)()),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_param(4, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        Object,
        typeof _impersonatedto.ImpersonateDto === "undefined" ? Object : _impersonatedto.ImpersonateDto,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "impersonate", null);
_ts_decorate([
    (0, _common.Post)("stop-impersonate"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiCookieAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Salir de la vista simulada y restaurar la sesión original de Administrador / Soporte TI"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Sesión administradora restaurada",
        type: _authresponsedto.AuthResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _decorators.ExtractToken)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_param(3, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        Object,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "stopImpersonate", null);
_ts_decorate([
    (0, _common.Post)("switch-role"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiCookieAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Elegir el rol al iniciar sesión o cambiarlo dentro del sistema"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Rol cambiado; se emite un token nuevo con el rol elegido",
        type: _authresponsedto.AuthResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 403,
        description: "No tiene ese rol, o la sesión es una vista simulada"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _decorators.ExtractToken)()),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_param(4, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        Object,
        typeof _switchroledto.SwitchRoleDto === "undefined" ? Object : _switchroledto.SwitchRoleDto,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "switchRole", null);
_ts_decorate([
    (0, _common.Get)("logout"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiCookieAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar sesión e invalidar cookie/token"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Sesión cerrada con éxito"
    }),
    _ts_param(0, (0, _decorators.ExtractToken)()),
    _ts_param(1, (0, _common.Res)({
        passthrough: true
    })),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_param(3, (0, _decorators.ExtractRefreshToken)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof Response === "undefined" ? Object : Response,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Get)("refresh-token"),
    (0, _swagger.ApiOperation)({
        summary: "Renovar sesión silenciosamente utilizando cookie o token previo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Token renovado con éxito",
        type: _authresponsedto.AuthResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 401,
        description: "Token inválido o expirado"
    }),
    _ts_param(0, (0, _decorators.ExtractRefreshToken)()),
    _ts_param(1, (0, _decorators.ClientInfo)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_param(3, (0, _decorators.ExtractToken)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "refreshToken", null);
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _throttler.Throttle)(_limiteaccesoutil.LIMITE_ACCESO),
    (0, _common.Post)("forgot-password"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Solicitar recuperación de contraseña verificando identidad"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Identidad verificada exitosamente"
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Datos incorrectos"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _forgotpassworddto.ForgotPasswordDto === "undefined" ? Object : _forgotpassworddto.ForgotPasswordDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "forgotPassword", null);
_ts_decorate([
    (0, _common.Post)("change-password"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiCookieAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar contraseña del usuario autenticado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Contraseña actualizada exitosamente"
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Contraseña actual incorrecta o nueva no cumple la política"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _decorators.ExtractToken)()),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        Object,
        typeof _changepassworddto.ChangePasswordDto === "undefined" ? Object : _changepassworddto.ChangePasswordDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
AuthController = _ts_decorate([
    (0, _swagger.ApiTags)("Autenticación"),
    (0, _common.Controller)("auth"),
    _ts_param(1, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService,
        typeof _services.SessionService === "undefined" ? Object : _services.SessionService
    ])
], AuthController);

//# sourceMappingURL=auth.controller.js.map