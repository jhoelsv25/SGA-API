"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposService", {
    enumerable: true,
    get: function() {
        return EquiposService;
    }
});
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _equiposrepository = require("./repositories/equipos.repository");
const _codigoequipoutil = require("./utils/codigo-equipo.util");
const _firmakioskoutil = require("./utils/firma-kiosko.util");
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
let EquiposService = class EquiposService {
    hashToken(rawToken) {
        return _crypto.createHash("sha256").update(rawToken).digest("hex");
    }
    async findAll() {
        return this.equiposRepository.findAll();
    }
    async findById(id) {
        const equipo = await this.equiposRepository.findById(id);
        if (!equipo) {
            throw new _common.NotFoundException("Equipo no encontrado.");
        }
        return equipo;
    }
    async create(dto, actorId, ip) {
        // 1. Validar nombre repetido
        const existing = await this.equiposRepository.findByName(dto.nombre);
        if (existing) {
            throw new _common.ConflictException("Ya existe un equipo con ese nombre.");
        }
        // 2. Validar que tenga usuarios permitidos
        if (!dto.usuariosPermitidos || dto.usuariosPermitidos.trim().length === 0) {
            throw new _common.BadRequestException("Indique quién puede usar este equipo.");
        }
        // 3. Regla de negocio: Kiosko de sesiones
        if (dto.proposito === "sesiones") {
            const isKiosko = dto.tipo === "kiosko";
            const isSoloDocentes = dto.usuariosPermitidos.trim().toLowerCase() === "docentes";
            if (!isKiosko || !isSoloDocentes) {
                throw new _common.BadRequestException("Un equipo de sesiones debe ser un kiosko de uso exclusivo de docentes.");
            }
        }
        const created = await this.equiposRepository.create(dto);
        // 4. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "equipos_autorizados",
            registroId: created.id,
            valorNuevo: {
                nombre: created.nombre,
                tipo: created.tipo,
                proposito: created.proposito,
                usuariosPermitidos: created.usuariosPermitidos
            },
            direccionIp: ip
        });
        return created;
    }
    async update(id, dto, actorId, ip) {
        const current = await this.findById(id);
        if (current.nombre.toLowerCase() !== dto.nombre.trim().toLowerCase()) {
            const existing = await this.equiposRepository.findByName(dto.nombre);
            if (existing && existing.id !== id) {
                throw new _common.ConflictException("Ya existe un equipo con ese nombre.");
            }
        }
        if (!dto.usuariosPermitidos || dto.usuariosPermitidos.trim().length === 0) {
            throw new _common.BadRequestException("Indique quién puede usar este equipo.");
        }
        if (current.proposito === "sesiones") {
            if (dto.usuariosPermitidos.trim().toLowerCase() !== "docentes") {
                throw new _common.BadRequestException("Un equipo de sesiones debe ser un kiosko de uso exclusivo de docentes.");
            }
        }
        const updated = await this.equiposRepository.update(id, dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "equipos_autorizados",
            registroId: id,
            valorAnterior: {
                nombre: current.nombre,
                ubicacion: current.ubicacion,
                usuariosPermitidos: current.usuariosPermitidos
            },
            valorNuevo: {
                nombre: updated.nombre,
                ubicacion: updated.ubicacion,
                usuariosPermitidos: updated.usuariosPermitidos
            },
            direccionIp: ip
        });
        return updated;
    }
    async toggleActivo(id, activo, actorId, ip) {
        const current = await this.findById(id);
        const updated = await this.equiposRepository.toggleActivo(id, activo);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "equipos_autorizados",
            registroId: id,
            valorAnterior: {
                activo: current.activo
            },
            valorNuevo: {
                activo: updated.activo
            },
            direccionIp: ip
        });
        return updated;
    }
    async autorizar(id, llavePublica, actorId, ip) {
        const current = await this.findById(id);
        if (!current.activo) {
            throw new _common.BadRequestException("No se puede autorizar un equipo desactivado.");
        }
        if (!(0, _firmakioskoutil.importarLlavePublica)(llavePublica)) {
            throw new _common.BadRequestException("El identificador del equipo no es válido.");
        }
        // Solo se guarda la huella de la llave pública
        const tokenHash = this.hashToken(llavePublica);
        const updated = await this.equiposRepository.authorize(id, tokenHash, actorId);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "equipos_autorizados",
            registroId: id,
            valorNuevo: {
                autorizado: true,
                autorizadoPorId: actorId,
                fechaAutorizacion: updated.autorizadoEn
            },
            direccionIp: ip
        });
        return {
            message: "Equipo autorizado. Ya puede usarse como kiosko.",
            equipo: updated
        };
    }
    async validarKiosko(rawToken) {
        if (!rawToken || rawToken.trim().length === 0) {
            throw new _common.UnauthorizedException("Este equipo no está autorizado. Comuníquese con el área de TI.");
        }
        const tokenHash = this.hashToken(rawToken.trim());
        const equipo = await this.equiposRepository.findByTokenHash(tokenHash);
        if (!equipo || !equipo.autorizado || !equipo.activo) {
            throw new _common.UnauthorizedException("Este equipo no está autorizado. Comuníquese con el área de TI.");
        }
        // Actualizar marca de último acceso
        await this.equiposRepository.updateLastAccess(equipo.id);
        return {
            valido: true,
            message: "Equipo autorizado y activo.",
            equipo,
            codigo: (0, _codigoequipoutil.codigoDeEquipo)(tokenHash)
        };
    }
    constructor(equiposRepository, auditService){
        this.equiposRepository = equiposRepository;
        this.auditService = auditService;
    }
};
EquiposService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _equiposrepository.EquiposRepository === "undefined" ? Object : _equiposrepository.EquiposRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], EquiposService);

//# sourceMappingURL=equipos.service.js.map