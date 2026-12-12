"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "JwtStrategy", {
    enumerable: true,
    get: function() {
        return JwtStrategy;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _passport = require("@nestjs/passport");
const _nestjscls = require("nestjs-cls");
const _passportjwt = require("passport-jwt");
const _actorrealutil = require("../../../common/utils/actor-real.util");
const _utils = require("../../../common/utils");
const _cacheservice = require("../../../core/cache/cache.service");
const _authrepository = require("../repositories/auth.repository");
const _cacheusuarioutil = require("../utils/cache-usuario.util");
const _jwtsecretutil = require("../utils/jwt-secret.util");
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
const TTL_JWT_CACHE_SEGUNDOS = 60;
const TTL_REVOCADO_CACHE_SEGUNDOS = 3_600;
const MAXIMO_SESIONES_EN_CACHE = 20;
const extraerToken = _passportjwt.ExtractJwt.fromExtractors([
    _passportjwt.ExtractJwt.fromAuthHeaderAsBearerToken(),
    (request)=>{
        const cookies = request?.cookies;
        return cookies?.access_token ?? null;
    }
]);
let JwtStrategy = class JwtStrategy extends (0, _passport.PassportStrategy)(_passportjwt.Strategy) {
    async validate(request, payload) {
        const token = extraerToken(request);
        const tokenHash = token ? (0, _utils.hashSha256)(token) : null;
        if (tokenHash && await this.cacheService?.get(`auth:revoked:${tokenHash}`)) {
            throw new _common.UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
        }
        const claveUsuario = (0, _cacheusuarioutil.claveCacheUsuario)(payload.sub);
        const cacheado = await this.cacheService?.get(claveUsuario);
        const comprobada = !tokenHash || cacheado?.sesiones?.includes(tokenHash) === true;
        let usuario = comprobada ? cacheado?.usuario ?? null : null;
        let roles = comprobada ? cacheado?.roles ?? [] : [];
        if (!usuario) {
            if (this.authRepository.validarJwtUsuario) {
                const validacion = await this.authRepository.validarJwtUsuario(payload.sub, tokenHash);
                if (validacion.sesionCerrada) {
                    if (tokenHash) {
                        await this.cacheService?.set(`auth:revoked:${tokenHash}`, true, TTL_REVOCADO_CACHE_SEGUNDOS);
                    }
                    throw new _common.UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
                }
                usuario = validacion.usuario;
                roles = validacion.roles;
            } else {
                if (tokenHash && await this.authRepository.isSessionClosed(tokenHash)) {
                    if (tokenHash) {
                        await this.cacheService?.set(`auth:revoked:${tokenHash}`, true, TTL_REVOCADO_CACHE_SEGUNDOS);
                    }
                    throw new _common.UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
                }
                usuario = await this.authRepository.findUserById(payload.sub);
                roles = usuario ? await this.authRepository.findUserRoles(usuario.id) : [];
            }
            if (usuario && usuario.eliminadoEn === null && usuario.estado === "activo") {
                await this.cacheService?.set(claveUsuario, {
                    usuario,
                    roles,
                    sesiones: [
                        ...cacheado?.sesiones ?? [],
                        ...tokenHash ? [
                            tokenHash
                        ] : []
                    ].slice(-MAXIMO_SESIONES_EN_CACHE)
                }, TTL_JWT_CACHE_SEGUNDOS);
            }
        } else if (tokenHash && !this.cacheService) {
            // Sin Redis se mantiene la validación directa
            if (await this.authRepository.isSessionClosed(tokenHash)) {
                throw new _common.UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
            }
        }
        if (!usuario || usuario.eliminadoEn !== null) {
            throw new _common.UnauthorizedException("Usuario no encontrado o dado de baja");
        }
        if (usuario.estado !== "activo") {
            throw new _common.UnauthorizedException("La cuenta de usuario no se encuentra activa");
        }
        // RF-001 V2: el token lleva el rol activo; debe seguir asignado al usuario.
        // Sin filas en usuario_roles (datos previos a la migración 0002) se usa usuarios.rol_id.
        const activeRole = roles.length > 0 ? roles.find((p)=>p.rolId === payload.roleId) : payload.roleId === usuario.rolId ? {
            rolId: usuario.rolId,
            nombre: payload.role
        } : undefined;
        if (!activeRole) {
            throw new _common.UnauthorizedException("Su rol ya no está asignado. Ingrese nuevamente.");
        }
        if (payload.impersonatedBy && this.cls?.isActive()) {
            const { userId, username, role } = payload.impersonatedBy;
            this.cls.set(_actorrealutil.CLAVE_ACTOR_REAL, {
                userId,
                username,
                role
            });
        }
        return {
            id: usuario.id,
            username: usuario.nombreUsuario,
            roleId: activeRole.rolId,
            role: activeRole.nombre,
            personaId: usuario.personaId,
            rolPendiente: payload.rolPendiente === true,
            recordar: payload.recordar === true,
            impersonatedBy: payload.impersonatedBy
        };
    }
    constructor(configService, authRepository, cacheService, cls){
        super({
            jwtFromRequest: extraerToken,
            ignoreExpiration: false,
            passReqToCallback: true,
            secretOrKey: (0, _jwtsecretutil.getJwtSecret)(configService)
        }), this.authRepository = authRepository, this.cacheService = cacheService, this.cls = cls;
    }
};
JwtStrategy = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _authrepository.AuthRepository === "undefined" ? Object : _authrepository.AuthRepository,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService,
        typeof _nestjscls.ClsService === "undefined" ? Object : _nestjscls.ClsService
    ])
], JwtStrategy);

//# sourceMappingURL=jwt.strategy.js.map