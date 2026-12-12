"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MenusService", {
    enumerable: true,
    get: function() {
        return MenusService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _menusrepository = require("./repositories/menus.repository");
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
let MenusService = class MenusService {
    async findAllModules(soloVigentes) {
        return this.menusRepository.findAllModules(soloVigentes);
    }
    async findModuleById(id) {
        const mod = await this.menusRepository.findModuleById(id);
        if (!mod) {
            throw new _common.NotFoundException("Módulo no encontrado.");
        }
        return mod;
    }
    async createModule(dto, actorId, ip) {
        const existing = await this.menusRepository.findModuleByCode(dto.codigo);
        if (existing) {
            throw new _common.ConflictException("Ya existe un módulo con ese código.");
        }
        const created = await this.menusRepository.createModule(dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "modulos",
            registroId: created.id,
            valorNuevo: {
                codigo: created.codigo,
                nombre: created.nombre
            },
            direccionIp: ip
        });
        return created;
    }
    async updateModule(id, dto, actorId, ip) {
        const mod = await this.findModuleById(id);
        if (dto.codigo && dto.codigo.trim().toLowerCase() !== mod.codigo.toLowerCase()) {
            const existing = await this.menusRepository.findModuleByCode(dto.codigo);
            if (existing && existing.id !== id) {
                throw new _common.ConflictException("Ya existe un módulo con ese código.");
            }
        }
        const updated = await this.menusRepository.updateModule(id, dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "modulos",
            registroId: id,
            valorAnterior: {
                codigo: mod.codigo,
                nombre: mod.nombre,
                vigente: mod.vigente
            },
            valorNuevo: {
                codigo: updated.codigo,
                nombre: updated.nombre,
                vigente: updated.vigente
            },
            direccionIp: ip
        });
        return updated;
    }
    async findAllMenuItems(moduloId) {
        return this.menusRepository.findAllMenuItems(moduloId);
    }
    async findMenuItemById(id) {
        const item = await this.menusRepository.findMenuItemById(id);
        if (!item) {
            throw new _common.NotFoundException("Elemento de menú no encontrado.");
        }
        return item;
    }
    async createContainer(dto, actorId, ip) {
        await this.findModuleById(dto.moduloId);
        const created = await this.menusRepository.createMenuItem({
            moduloId: dto.moduloId,
            nombre: dto.nombre,
            icono: dto.icono,
            orden: dto.orden,
            esContenedor: true,
            menuPadreId: null,
            ruta: null
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "menus",
            registroId: created.id,
            valorNuevo: {
                nombre: created.nombre,
                moduloId: created.moduloId,
                esContenedor: true
            },
            direccionIp: ip
        });
        return created;
    }
    async createOption(dto, actorId, ip) {
        // Regla: Una opción del menú debe tener contenedor y ruta
        if (!dto.menuPadreId || !dto.ruta || dto.ruta.trim() === "") {
            throw new _common.BadRequestException("Una opción del menú debe tener contenedor y ruta.");
        }
        await this.findModuleById(dto.moduloId);
        const parent = await this.findMenuItemById(dto.menuPadreId);
        if (!parent.esContenedor) {
            throw new _common.BadRequestException("El menú padre asignado debe ser un contenedor válido.");
        }
        const created = await this.menusRepository.createMenuItem({
            moduloId: dto.moduloId,
            menuPadreId: dto.menuPadreId,
            nombre: dto.nombre,
            ruta: dto.ruta.trim(),
            icono: dto.icono,
            orden: dto.orden,
            esContenedor: false,
            aplicaciones: dto.aplicaciones
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "menus",
            registroId: created.id,
            valorNuevo: {
                nombre: created.nombre,
                ruta: created.ruta,
                contenedorId: created.menuPadreId
            },
            direccionIp: ip
        });
        return created;
    }
    async updateMenuItem(id, dto, actorId, ip) {
        const item = await this.findMenuItemById(id);
        // Si es una opción, no se le puede vaciar la ruta
        if (!item.esContenedor && dto.ruta !== undefined && dto.ruta.trim() === "") {
            throw new _common.BadRequestException("Una opción del menú debe tener contenedor y ruta.");
        }
        // Si es un contenedor, no puede tener ruta ni padre
        if (item.esContenedor) {
            if (dto.ruta) {
                throw new _common.BadRequestException("Un contenedor no puede tener ruta.");
            }
            if (dto.menuPadreId) {
                throw new _common.BadRequestException("Un contenedor no puede tener padre.");
            }
        }
        const updated = await this.menusRepository.updateMenuItem(id, dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "menus",
            registroId: id,
            valorAnterior: {
                nombre: item.nombre,
                ruta: item.ruta,
                vigente: item.vigente
            },
            valorNuevo: {
                nombre: updated.nombre,
                ruta: updated.ruta,
                vigente: updated.vigente
            },
            direccionIp: ip
        });
        return updated;
    }
    async deleteMenuItem(id, actorId, ip) {
        const item = await this.findMenuItemById(id);
        await this.menusRepository.deleteMenuItem(id);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: "menus",
            registroId: id,
            valorAnterior: {
                nombre: item.nombre,
                esContenedor: item.esContenedor
            },
            direccionIp: ip
        });
        return {
            message: "Elemento de menú eliminado exitosamente"
        };
    }
    async getUserMenu(rolId, roleName) {
        const esAdmin = roleName === "Administrador";
        return this.menusRepository.getMenuTreeForRole(rolId, esAdmin);
    }
    constructor(menusRepository, auditService){
        this.menusRepository = menusRepository;
        this.auditService = auditService;
    }
};
MenusService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _menusrepository.MenusRepository === "undefined" ? Object : _menusrepository.MenusRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], MenusService);

//# sourceMappingURL=menus.service.js.map