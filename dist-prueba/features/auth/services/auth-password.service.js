"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthPasswordService", {
    enumerable: true,
    get: function() {
        return AuthPasswordService;
    }
});
const _common = require("@nestjs/common");
const _bcryptjs = /*#__PURE__*/ _interop_require_wildcard(require("bcryptjs"));
const _auditservice = require("../../../common/services/audit.service");
const _solicitudesaccesoservice = require("../../solicitudes-acceso/solicitudes-acceso.service");
const _repositories = require("../../variables-sistema/repositories");
const _constants = require("../constants");
const _authrepository = require("../repositories/auth.repository");
const _sessionservice = require("./session.service");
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
let AuthPasswordService = class AuthPasswordService {
    async verifyPassword(plainPassword, user) {
        let isValid = false;
        try {
            isValid = await _bcryptjs.compare(plainPassword, user.contrasenaHash);
        } catch (error) {
            this.logger.error(`Error al comparar hash con bcrypt: ${error.message}`);
            throw new _common.UnauthorizedException("Usuario o contraseña incorrectos");
        }
        if (!isValid) {
            const maxIntentos = await this.leerVariableNumerica(_constants.VAR_INTENTOS_BLOQUEO, _constants.DEFAULT_INTENTOS_BLOQUEO);
            const attempts = user.intentosFallidos + 1;
            const mustLock = attempts >= maxIntentos;
            try {
                await this.authRepository.updateLoginAttempts(user.id, attempts, mustLock);
            } catch (error) {
                this.logger.error(`Error actualizando intentos fallidos: ${error.message}`);
            }
            if (mustLock) {
                this.logger.warn(`Usuario ${user.nombreUsuario} bloqueado tras ${maxIntentos} intentos fallidos`);
                await this.auditService?.log({
                    usuarioId: null,
                    accion: "actualizar",
                    tabla: "usuarios",
                    registroId: user.id,
                    valorAnterior: {
                        estado: user.estado,
                        intentosFallidos: user.intentosFallidos
                    },
                    valorNuevo: {
                        estado: "bloqueado",
                        intentosFallidos: attempts
                    }
                });
                throw new _common.UnauthorizedException("Tu cuenta ha sido bloqueada por superar el límite de intentos fallidos.");
            }
            throw new _common.UnauthorizedException("Usuario o contraseña incorrectos");
        }
    }
    async changePassword(userId, dto, currentToken) {
        const user = await this.authRepository.findUserById(userId);
        if (!user) {
            throw new _common.UnauthorizedException("Usuario no encontrado");
        }
        this.assertUserIsActive(user);
        // 1. Validar que la contraseña actual sea correcta
        let isCurrentValid = false;
        try {
            isCurrentValid = await _bcryptjs.compare(dto.currentPassword, user.contrasenaHash);
        } catch (error) {
            this.logger.error(`Error comparando contraseña actual: ${error.message}`);
        }
        if (!isCurrentValid) {
            throw new _common.BadRequestException("Usuario o contraseña incorrectos.");
        }
        // 2. Validar la política de contraseña (longitud configurable, letras y números)
        const longitudMinima = await this.leerVariableNumerica(_constants.VAR_LONGITUD_CONTRASENA, _constants.DEFAULT_LONGITUD_CONTRASENA);
        if (dto.newPassword.length < longitudMinima || !_constants.PASSWORD_LETRAS_Y_NUMEROS.test(dto.newPassword)) {
            throw new _common.BadRequestException(`La contraseña debe tener al menos ${longitudMinima} caracteres, con letras y números.`);
        }
        // 3. Validar que la nueva contraseña sea distinta de la actual
        if (dto.newPassword === dto.currentPassword) {
            throw new _common.BadRequestException("La nueva contraseña debe ser distinta de la actual.");
        }
        // 4. Generar hash seguro de la nueva contraseña
        const newHash = await _bcryptjs.hash(dto.newPassword, 10);
        // 5. Actualizar contraseña y desmarcar cambio obligatorio
        await this.authRepository.updatePassword(user.id, newHash);
        // 6. Cerrar las demás sesiones abiertas del usuario
        if (currentToken) {
            await this.sessionService.revokeOtherSessions(user.id, currentToken);
        }
        await this.auditService?.log({
            usuarioId: user.id,
            accion: "actualizar",
            tabla: "usuarios",
            registroId: user.id,
            valorAnterior: {
                contrasenaCambiada: false
            },
            valorNuevo: {
                contrasenaCambiada: true,
                debeCambiarContrasena: false
            }
        });
        return {
            message: "Contraseña actualizada exitosamente."
        };
    }
    async forgotPassword(dto) {
        const normalizedUsername = dto.username.trim().toLowerCase();
        const userWithPersona = await this.authRepository.findUserWithPersonaByUsername(normalizedUsername);
        const identidadNoVerificada = new _common.BadRequestException("No se pudo verificar la identidad. Revisa el usuario y la fecha de nacimiento.");
        if (!userWithPersona || userWithPersona.fechaNacimiento !== dto.birthdate) {
            throw identidadNoVerificada;
        }
        if (this.solicitudesAccesoService && userWithPersona.personaId) {
            try {
                await this.solicitudesAccesoService.registrarSolicitud({
                    tipo: "restablecer_contrasena",
                    personaId: userWithPersona.personaId,
                    usuarioId: userWithPersona.id,
                    detalle: {
                        origen: "forgot-password",
                        usernameIngresado: normalizedUsername
                    }
                });
            } catch (error) {
                this.logger.error(`No se pudo registrar la solicitud de acceso para usuario ${userWithPersona.id}: ${error.message}`);
            }
        }
        return {
            message: "Tu identidad ha sido verificada. Se notificó a la administración académica para atender tu clave de restablecimiento."
        };
    }
    async leerVariableNumerica(codigo, porDefecto) {
        try {
            const variable = await this.variablesRepository?.findByCodigoVigente(codigo);
            const valor = Number(variable?.valor);
            return variable && Number.isFinite(valor) ? valor : porDefecto;
        } catch (error) {
            this.logger.warn(`No se pudo leer la variable ${codigo}: ${error.message}`);
            return porDefecto;
        }
    }
    assertUserIsActive(user) {
        if (user.estado === "bloqueado") {
            throw new _common.UnauthorizedException("Tu cuenta ha sido bloqueada temporalmente por múltiples intentos fallidos. Contacta al administrador.");
        }
        if (user.estado !== "activo") {
            throw new _common.UnauthorizedException("Tu cuenta se encuentra inactiva");
        }
    }
    constructor(authRepository, sessionService, auditService, variablesRepository, solicitudesAccesoService){
        this.authRepository = authRepository;
        this.sessionService = sessionService;
        this.auditService = auditService;
        this.variablesRepository = variablesRepository;
        this.solicitudesAccesoService = solicitudesAccesoService;
        this.logger = new _common.Logger(AuthPasswordService.name);
    }
};
AuthPasswordService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _authrepository.AuthRepository === "undefined" ? Object : _authrepository.AuthRepository,
        typeof _sessionservice.SessionService === "undefined" ? Object : _sessionservice.SessionService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _repositories.VariablesSistemaRepository === "undefined" ? Object : _repositories.VariablesSistemaRepository,
        typeof _solicitudesaccesoservice.SolicitudesAccesoService === "undefined" ? Object : _solicitudesaccesoservice.SolicitudesAccesoService
    ])
], AuthPasswordService);

//# sourceMappingURL=auth-password.service.js.map