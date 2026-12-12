"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthService", {
    enumerable: true,
    get: function() {
        return AuthService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cacheservice = require("../../core/cache/cache.service");
const _authrepository = require("./repositories/auth.repository");
const _services = require("./services");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
const _variablessistemaservice = require("../variables-sistema/variables-sistema.service");
const _login = /*#__PURE__*/ _interop_require_wildcard(require("./services/auth/login"));
const _impersonate = /*#__PURE__*/ _interop_require_wildcard(require("./services/auth/impersonate"));
const _despacharalertanuevodispositivo = /*#__PURE__*/ _interop_require_wildcard(require("./services/auth/despachar-alerta-nuevo-dispositivo"));
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
let AuthService = class AuthService {
    dependencias() {
        return {
            authRepository: this.authRepository,
            sessionService: this.sessionService,
            authPasswordService: this.authPasswordService,
            auditService: this.auditService,
            notificacionesService: this.notificacionesService,
            variablesService: this.variablesService,
            cacheService: this.cacheService
        };
    }
    llamadas() {
        return {
            resolverRespuestaCheckToken: (userId, activeRoleId)=>this.resolverRespuestaCheckToken(userId, activeRoleId),
            invalidarCacheUsuario: (userId)=>this.invalidarCacheUsuario(userId),
            assertUserIsActive: (user)=>this.assertUserIsActive(user),
            resolveRoles: (user)=>this.resolveRoles(user),
            armarRespuestaDesdeContexto: (contexto)=>this.armarRespuestaDesdeContexto(contexto),
            buildUserRole: (user, requestedRoleId)=>this.buildUserRole(user, requestedRoleId),
            despacharAlertaNuevoDispositivo: (userId, ipAddress)=>this.despacharAlertaNuevoDispositivo(userId, ipAddress)
        };
    }
    async login(dto, ipAddress, userAgent) {
        return _login.login(this.dependencias(), this.llamadas(), dto, ipAddress, userAgent);
    }
    async checkToken(userId, activeRoleId, impersonatedBy) {
        return _login.checkToken(this.dependencias(), this.llamadas(), userId, activeRoleId, impersonatedBy);
    }
    async resolverRespuestaCheckToken(userId, activeRoleId) {
        return _login.resolverRespuestaCheckToken(this.dependencias(), this.llamadas(), userId, activeRoleId);
    }
    async refreshToken(oldToken, ipAddress, userAgent) {
        return _login.refreshToken(this.dependencias(), this.llamadas(), oldToken, ipAddress, userAgent);
    }
    async switchRole(userId, dto, session, oldToken, ipAddress, userAgent) {
        return _login.switchRole(this.dependencias(), this.llamadas(), userId, dto, session, oldToken, ipAddress, userAgent);
    }
    /**
   * Inicia una vista simulada ("Ver como usuario").
   * Exclusivo para Administrador o Soporte TI.
   */ async impersonate(adminUser, dto, oldToken, ipAddress, userAgent) {
        return _impersonate.impersonate(this.dependencias(), this.llamadas(), adminUser, dto, oldToken, ipAddress, userAgent);
    }
    /**
   * Finaliza la vista simulada y restaura la sesión del Administrador o Soporte TI.
   */ async stopImpersonate(currentUser, oldToken, ipAddress, userAgent) {
        return _impersonate.stopImpersonate(this.dependencias(), this.llamadas(), currentUser, oldToken, ipAddress, userAgent);
    }
    async logout(token, ipAddress) {
        return _impersonate.logout(this.dependencias(), this.llamadas(), token, ipAddress);
    }
    async forgotPassword(dto) {
        return _impersonate.forgotPassword(this.dependencias(), dto);
    }
    async changePassword(userId, dto, currentToken) {
        return _impersonate.changePassword(this.dependencias(), this.llamadas(), userId, dto, currentToken);
    }
    // --- MÉTODOS PRIVADOS / HELPERS COHESIVOS ---
    async invalidarCacheUsuario(userId) {
        return _impersonate.invalidarCacheUsuario(this.dependencias(), userId);
    }
    assertUserIsActive(user) {
        return _impersonate.assertUserIsActive(user);
    }
    async resolveRoles(user) {
        return _impersonate.resolveRoles(this.dependencias(), user);
    }
    armarRespuestaDesdeContexto(contexto) {
        return _impersonate.armarRespuestaDesdeContexto(contexto);
    }
    async buildUserRole(user, requestedRoleId) {
        return _impersonate.buildUserRole(this.dependencias(), this.llamadas(), user, requestedRoleId);
    }
    /**
   * Envía una notificación si el switch 'notificacion.alerta_nuevo_dispositivo'
   * está habilitado en la base de datos (RF-001 / RF-004).
   */ async despacharAlertaNuevoDispositivo(userId, ipAddress) {
        return _despacharalertanuevodispositivo.despacharAlertaNuevoDispositivo(this.dependencias(), userId, ipAddress);
    }
    constructor(authRepository, sessionService, authPasswordService, auditService, notificacionesService, variablesService, cacheService){
        this.authRepository = authRepository;
        this.sessionService = sessionService;
        this.authPasswordService = authPasswordService;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
        this.variablesService = variablesService;
        this.cacheService = cacheService;
        this.logger = new _common.Logger(AuthService.name);
    }
};
AuthService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _authrepository.AuthRepository === "undefined" ? Object : _authrepository.AuthRepository,
        typeof _services.SessionService === "undefined" ? Object : _services.SessionService,
        typeof _services.AuthPasswordService === "undefined" ? Object : _services.AuthPasswordService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], AuthService);

//# sourceMappingURL=auth.service.js.map