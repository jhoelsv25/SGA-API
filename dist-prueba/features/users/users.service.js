"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UsersService", {
    enumerable: true,
    get: function() {
        return UsersService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cacheservice = require("../../core/cache/cache.service");
const _cacheusuarioutil = require("../auth/utils/cache-usuario.util");
const _utils = require("../../common/utils");
const _constants = require("../auth/constants");
const _repositories = require("../variables-sistema/repositories");
const _rolesrepository = require("../roles/repositories/roles.repository");
const _constants1 = require("./constants");
const _usersrepository = require("./repositories/users.repository");
const _services = require("./services");
const _passwordgeneratorutil = require("./utils/password-generator.util");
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
let UsersService = class UsersService {
    /** Cierra las sesiones y borra lo guardado en caché, para que se rechacen desde el pedido siguiente. */ async cerrarSesiones(usuarioId) {
        await this.usersRepository.closeAllUserSessions(usuarioId);
        await this.cacheService?.del((0, _cacheusuarioutil.claveCacheUsuario)(usuarioId));
    }
    async findUsers(query) {
        return this.usersRepository.findUsers(query);
    }
    async findEligiblePersonas(search) {
        return this.usersRepository.findEligiblePersonas(search);
    }
    async findUserById(id) {
        const user = await this.usersRepository.findUserById(id);
        if (!user) {
            throw new _common.NotFoundException("Usuario no encontrado.");
        }
        return user;
    }
    /**
   * RF-002 V3: registro único. Persona (del padrón o nueva) → cargo → cuenta → roles,
   * en una sola transacción. Si la persona ya tiene cuenta, solo se le agregan el
   * cargo y los roles que le falten (no se crea otra cuenta).
   */ async create(dto, actorId, ip) {
        // 1. Persona: se indica una del padrón o una nueva, no ambas
        if (Boolean(dto.personaId) === Boolean(dto.persona)) {
            throw new _common.BadRequestException(_constants1.USER_ROLE_MESSAGES.PERSONA_REQUIRED);
        }
        let personaId = dto.personaId;
        let numeroDocumento;
        if (dto.personaId) {
            const persona = await this.usersRepository.findPersonaById(dto.personaId);
            if (!persona) {
                throw new _common.NotFoundException("La persona seleccionada no existe en el padrón.");
            }
            numeroDocumento = persona.numeroDocumento;
        } else {
            const nueva = dto.persona;
            // Padrón único: si el documento ya existe, se reutiliza la persona
            const existente = await this.usersRepository.findPersonaByDocumento(nueva.tipoDocumento, nueva.numeroDocumento);
            if (existente) {
                personaId = existente.id;
            } else if (nueva.correo && await this.usersRepository.existeCorreo(nueva.correo)) {
                throw new _common.ConflictException(_constants1.USER_ROLE_MESSAGES.CORREO_REPETIDO);
            }
            numeroDocumento = nueva.numeroDocumento.trim();
        }
        // 2. Cargo obligatorio (formal; los accesos los dan los roles)
        if (!await this.usersRepository.isCargoVigente(dto.cargoId)) {
            throw new _common.NotFoundException(_constants1.USER_ROLE_MESSAGES.CARGO_NOT_FOUND);
        }
        // 3. Roles: los indicados o, si no se indican, los sugeridos por el cargo
        let rolIds = dto.rolIds ?? [];
        if (rolIds.length > 0) {
            for (const rolId of rolIds){
                const role = await this.rolesRepository.findById(rolId);
                if (!role || !role.activo) {
                    throw new _common.NotFoundException(_constants1.USER_ROLE_MESSAGES.ROLE_NOT_FOUND);
                }
            }
        } else {
            rolIds = await this.usersRepository.findRolesSugeridosActivos(dto.cargoId);
            if (rolIds.length === 0) {
                throw new _common.BadRequestException(_constants1.USER_ROLE_MESSAGES.CARGO_SIN_ROLES);
            }
        }
        // RF-002 V4: Docente, Estudiante y Apoderado exigen su ficha vigente
        await this.userRolesService.exigirFichaParaRoles(personaId, rolIds);
        // 4. Cuenta: si la persona ya tiene una, se reutiliza
        const cuentaExistente = personaId ? await this.usersRepository.findUserByPersonaId(personaId) : null;
        let tempPassword = null;
        let contrasenaHash;
        const nombreUsuario = (dto.nombreUsuario ?? numeroDocumento).trim();
        if (!cuentaExistente) {
            const existingUsername = await this.usersRepository.findUserByUsername(nombreUsuario);
            if (existingUsername) {
                throw new _common.ConflictException("El nombre de usuario ya está en uso.");
            }
            tempPassword = (0, _passwordgeneratorutil.generateTemporaryPassword)(_constants1.TEMP_PASSWORD_LENGTH);
            contrasenaHash = await (0, _utils.hashPassword)(tempPassword);
        }
        // 5. Registro único en una transacción
        const usuarioId = await this.usersRepository.registrarCuenta({
            personaId,
            nuevaPersona: personaId ? undefined : dto.persona,
            cargoId: dto.cargoId,
            rolIds,
            usuarioExistenteId: cuentaExistente?.id,
            nombreUsuario,
            contrasenaHash,
            actorId
        });
        const user = await this.usersRepository.findUserById(usuarioId);
        // 6. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: cuentaExistente ? "actualizar" : "crear",
            tabla: "usuarios",
            registroId: user.id,
            valorNuevo: {
                nombreUsuario: user.nombreUsuario,
                personaId: user.persona.id,
                cargoId: dto.cargoId,
                rolIds,
                estado: user.estado
            },
            direccionIp: ip
        });
        return {
            usuario: user,
            tempPassword,
            cuentaExistente: Boolean(cuentaExistente)
        };
    }
    // ── Delegaciones a UserRolesService (RF-002 V2) ──
    async changeRole(id, dto, actorUser, ip) {
        return this.userRolesService.changeRole(id, dto, actorUser, ip);
    }
    async listRoles(id, includeRetired = false) {
        return this.userRolesService.listRoles(id, includeRetired);
    }
    async addRole(id, dto, actorUser, ip) {
        return this.userRolesService.addRole(id, dto, actorUser, ip);
    }
    async setPrincipalRole(id, rolId, actorUser, ip) {
        return this.userRolesService.setPrincipalRole(id, rolId, actorUser, ip);
    }
    async retireRole(id, rolId, actorUser, ip) {
        return this.userRolesService.retireRole(id, rolId, actorUser, ip);
    }
    // ── Gestión del estado y credenciales de la cuenta ──
    async unlock(id, actorId, ip) {
        const user = await this.findUserById(id);
        const updated = await this.usersRepository.update(id, {
            estado: "activo",
            intentosFallidos: 0
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "usuarios",
            registroId: id,
            valorAnterior: {
                estado: user.estado,
                intentosFallidos: user.intentosFallidos
            },
            valorNuevo: {
                estado: "activo",
                intentosFallidos: 0
            },
            direccionIp: ip
        });
        return updated;
    }
    async deactivate(id, actorUser, ip) {
        // Regla: No puede desactivar su propia cuenta
        if (actorUser.id === id) {
            throw new _common.BadRequestException("No puede desactivar su propia cuenta ni cambiar su propio rol.");
        }
        const user = await this.findUserById(id);
        const updated = await this.usersRepository.update(id, {
            estado: "inactivo"
        });
        // Cierra todas sus sesiones abiertas
        await this.cerrarSesiones(id);
        await this.auditService.log({
            usuarioId: actorUser.id,
            accion: "actualizar",
            tabla: "usuarios",
            registroId: id,
            valorAnterior: {
                estado: user.estado
            },
            valorNuevo: {
                estado: "inactivo"
            },
            direccionIp: ip
        });
        return updated;
    }
    async reactivate(id, actorId, ip) {
        const user = await this.findUserById(id);
        const updated = await this.usersRepository.update(id, {
            estado: "activo"
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "usuarios",
            registroId: id,
            valorAnterior: {
                estado: user.estado
            },
            valorNuevo: {
                estado: "activo"
            },
            direccionIp: ip
        });
        return updated;
    }
    async resetPassword(id, actorId, ip, dto = {}, actorEsAdministrador = false) {
        await this.findUserById(id);
        // RF-007 V7: Soporte TI restablece cualquier cuenta, menos las de un Administrador
        if (!actorEsAdministrador && await this.usersRepository.esAdministrador(id)) {
            throw new _common.ForbiddenException("Solo un Administrador puede cambiar la contraseña de un Administrador.");
        }
        // Contraseña escrita por el administrador (validada con la política) o generada
        const manual = dto.contrasena !== undefined && dto.contrasena !== "";
        if (manual) {
            await this.validarPoliticaContrasena(dto.contrasena);
        }
        const tempPassword = manual ? dto.contrasena : (0, _passwordgeneratorutil.generateTemporaryPassword)(_constants1.TEMP_PASSWORD_LENGTH);
        const newHash = await (0, _utils.hashPassword)(tempPassword);
        const debeCambiarContrasena = dto.debeCambiarContrasena ?? true;
        await this.usersRepository.update(id, {
            contrasenaHash: newHash,
            debeCambiarContrasena,
            intentosFallidos: 0
        });
        // Cierra todas las sesiones abiertas
        await this.cerrarSesiones(id);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "usuarios",
            registroId: id,
            valorNuevo: {
                debeCambiarContrasena,
                claveRestablecida: true,
                origen: manual ? "manual" : "generada"
            },
            direccionIp: ip
        });
        return {
            message: "Contraseña restablecida exitosamente",
            tempPassword
        };
    }
    /** Misma política que el cambio de contraseña: longitud mínima configurable, letras y números. */ async validarPoliticaContrasena(contrasena) {
        let longitudMinima = _constants.DEFAULT_LONGITUD_CONTRASENA;
        try {
            const variable = await this.variablesRepository?.findByCodigoVigente(_constants.VAR_LONGITUD_CONTRASENA);
            const valor = Number(variable?.valor);
            if (variable && Number.isFinite(valor)) longitudMinima = valor;
        } catch  {
        // sin variable configurada: se usa el valor por defecto
        }
        if (contrasena.length < longitudMinima || !_constants.PASSWORD_LETRAS_Y_NUMEROS.test(contrasena)) {
            throw new _common.BadRequestException(`La contraseña debe tener al menos ${longitudMinima} caracteres, con letras y números.`);
        }
    }
    async updateUsername(id, dto, actorId, ip) {
        const user = await this.findUserById(id);
        if (user.nombreUsuario.toLowerCase() !== dto.nombreUsuario.trim().toLowerCase()) {
            const existing = await this.usersRepository.findUserByUsername(dto.nombreUsuario);
            if (existing && existing.id !== id) {
                throw new _common.ConflictException("El nombre de usuario ya está en uso.");
            }
        }
        const updated = await this.usersRepository.update(id, {
            nombreUsuario: dto.nombreUsuario.trim()
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "usuarios",
            registroId: id,
            valorAnterior: {
                nombreUsuario: user.nombreUsuario
            },
            valorNuevo: {
                nombreUsuario: updated.nombreUsuario
            },
            direccionIp: ip
        });
        return updated;
    }
    constructor(usersRepository, rolesRepository, auditService, userRolesService, variablesRepository, cacheService){
        this.usersRepository = usersRepository;
        this.rolesRepository = rolesRepository;
        this.auditService = auditService;
        this.userRolesService = userRolesService;
        this.variablesRepository = variablesRepository;
        this.cacheService = cacheService;
    }
};
UsersService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _usersrepository.UsersRepository === "undefined" ? Object : _usersrepository.UsersRepository,
        typeof _rolesrepository.RolesRepository === "undefined" ? Object : _rolesrepository.RolesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _services.UserRolesService === "undefined" ? Object : _services.UserRolesService,
        typeof _repositories.VariablesSistemaRepository === "undefined" ? Object : _repositories.VariablesSistemaRepository,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], UsersService);

//# sourceMappingURL=users.service.js.map