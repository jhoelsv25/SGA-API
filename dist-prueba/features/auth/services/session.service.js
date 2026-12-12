"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SessionService", {
    enumerable: true,
    get: function() {
        return SessionService;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _jwt = require("@nestjs/jwt");
const _utils = require("../../../common/utils");
const _cacheservice = require("../../../core/cache/cache.service");
const _jwtsecretutil = require("../utils/jwt-secret.util");
const _authrepository = require("../repositories/auth.repository");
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
const TTL_TOKEN_REVOCADO_SEGUNDOS = 86_400;
let SessionService = class SessionService {
    generateAccessToken(payload, rememberMe = false) {
        try {
            const expiresIn = rememberMe ? "30d" : this.configService.get("JWT_EXPIRES_IN", "1d");
            return this.jwtService.sign(payload, {
                expiresIn
            });
        } catch (error) {
            this.logger.error(`Error al firmar token JWT: ${error.message}`);
            throw new _common.InternalServerErrorException("No se pudo generar el token de acceso");
        }
    }
    /**
   * Genera un JWT de renovación con mayor vigencia (7 días, o 30 días con "Recordarme")
   * para almacenarse exclusivamente en cookie HttpOnly.
   */ generateRefreshToken(payload, rememberMe = false) {
        try {
            const expiresIn = rememberMe ? "30d" : "7d";
            const { iat: _iat, exp: _exp, ...payloadLimpio } = payload;
            return this.jwtService.sign(payloadLimpio, {
                expiresIn
            });
        } catch (error) {
            this.logger.error(`Error al firmar token de renovación JWT: ${error.message}`);
            throw new _common.InternalServerErrorException("No se pudo generar el token de renovación");
        }
    }
    verifyAccessToken(token) {
        try {
            return this.jwtService.verify(token, {
                secret: (0, _jwtsecretutil.getJwtSecret)(this.configService)
            });
        } catch (error) {
            this.logger.warn(`Token inválido o expirado: ${error.message}`);
            throw new _common.UnauthorizedException("Token de sesión expirado o inválido");
        }
    }
    async recordSession(params) {
        try {
            const tokenHash = (0, _utils.hashSha256)(params.token);
            const days = params.rememberMe ? 30 : 1;
            const expiraEn = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
            await this.authRepository.createSession({
                usuarioId: params.userId,
                tokenHash,
                direccionIp: params.ipAddress ?? null,
                navegador: params.userAgent ? params.userAgent.substring(0, 255) : null,
                expiraEn
            });
        } catch (error) {
            this.logger.error(`Error persistiendo sesión para el usuario ${params.userId}: ${error.message}`);
        }
    }
    async revokeSession(token) {
        try {
            const tokenHash = (0, _utils.hashSha256)(token);
            await Promise.all([
                this.authRepository.closeSession(tokenHash),
                this.cacheService?.set(`auth:revoked:${tokenHash}`, true, TTL_TOKEN_REVOCADO_SEGUNDOS)
            ]);
        } catch (error) {
            this.logger.warn(`Error al revocar sesión en BD: ${error.message}`);
        }
    }
    async revokeOtherSessions(userId, currentToken) {
        try {
            const currentTokenHash = (0, _utils.hashSha256)(currentToken);
            await this.authRepository.closeOtherSessions(userId, currentTokenHash);
        } catch (error) {
            this.logger.warn(`Error al revocar otras sesiones en BD: ${error.message}`);
        }
    }
    hashToken(token) {
        return (0, _utils.hashSha256)(token);
    }
    constructor(jwtService, configService, authRepository, cacheService){
        this.jwtService = jwtService;
        this.configService = configService;
        this.authRepository = authRepository;
        this.cacheService = cacheService;
        this.logger = new _common.Logger(SessionService.name);
    }
};
SessionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _jwt.JwtService === "undefined" ? Object : _jwt.JwtService,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _authrepository.AuthRepository === "undefined" ? Object : _authrepository.AuthRepository,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], SessionService);

//# sourceMappingURL=session.service.js.map