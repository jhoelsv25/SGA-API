"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MenusRepository", {
    enumerable: true,
    get: function() {
        return MenusRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
let MenusRepository = class MenusRepository {
    async findAllModules(soloVigentes) {
        const conditions = [];
        if (soloVigentes) {
            conditions.push((0, _drizzleorm.eq)(_schema.modulos.vigente, true));
        }
        const rows = await this.db.select({
            id: _schema.modulos.id,
            codigo: _schema.modulos.codigo,
            nombre: _schema.modulos.nombre,
            icono: _schema.modulos.icono,
            orden: _schema.modulos.orden,
            vigente: _schema.modulos.vigente,
            creadoEn: _schema.modulos.creadoEn
        }).from(_schema.modulos).where(conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined).orderBy(_schema.modulos.orden);
        return rows;
    }
    async findModuleById(id) {
        const [row] = await this.db.select({
            id: _schema.modulos.id,
            codigo: _schema.modulos.codigo,
            nombre: _schema.modulos.nombre,
            icono: _schema.modulos.icono,
            orden: _schema.modulos.orden,
            vigente: _schema.modulos.vigente,
            creadoEn: _schema.modulos.creadoEn
        }).from(_schema.modulos).where((0, _drizzleorm.eq)(_schema.modulos.id, id)).limit(1);
        return row ?? null;
    }
    async findModuleByCode(code) {
        const [row] = await this.db.select({
            id: _schema.modulos.id,
            codigo: _schema.modulos.codigo,
            nombre: _schema.modulos.nombre,
            icono: _schema.modulos.icono,
            orden: _schema.modulos.orden,
            vigente: _schema.modulos.vigente,
            creadoEn: _schema.modulos.creadoEn
        }).from(_schema.modulos).where((0, _drizzleorm.ilike)(_schema.modulos.codigo, code.trim())).limit(1);
        return row ?? null;
    }
    async createModule(data) {
        const [created] = await this.db.insert(_schema.modulos).values({
            codigo: data.codigo.trim().toLowerCase(),
            nombre: data.nombre.trim(),
            icono: data.icono?.trim() ?? null,
            orden: data.orden,
            vigente: data.vigente ?? true
        }).returning();
        return created;
    }
    async updateModule(id, data) {
        const updateValues = {};
        if (data.codigo !== undefined) {
            updateValues.codigo = data.codigo.trim().toLowerCase();
        }
        if (data.nombre !== undefined) {
            updateValues.nombre = data.nombre.trim();
        }
        if (data.icono !== undefined) {
            updateValues.icono = data.icono?.trim() ?? null;
        }
        if (data.orden !== undefined) {
            updateValues.orden = data.orden;
        }
        if (data.vigente !== undefined) {
            updateValues.vigente = data.vigente;
        }
        const [updated] = await this.db.update(_schema.modulos).set(updateValues).where((0, _drizzleorm.eq)(_schema.modulos.id, id)).returning();
        return updated;
    }
    async findAllMenuItems(moduloId) {
        const conditions = [];
        if (moduloId) {
            conditions.push((0, _drizzleorm.eq)(_schema.menus.moduloId, moduloId));
        }
        const rows = await this.db.select({
            id: _schema.menus.id,
            menuPadreId: _schema.menus.menuPadreId,
            moduloId: _schema.menus.moduloId,
            nombre: _schema.menus.nombre,
            ruta: _schema.menus.ruta,
            icono: _schema.menus.icono,
            orden: _schema.menus.orden,
            esContenedor: _schema.menus.esContenedor,
            vigente: _schema.menus.vigente,
            aplicaciones: _schema.menus.aplicaciones,
            creadoEn: _schema.menus.creadoEn
        }).from(_schema.menus).where(conditions.length > 0 ? (0, _drizzleorm.and)(...conditions) : undefined).orderBy(_schema.menus.orden);
        return rows;
    }
    async findMenuItemById(id) {
        const [row] = await this.db.select({
            id: _schema.menus.id,
            menuPadreId: _schema.menus.menuPadreId,
            moduloId: _schema.menus.moduloId,
            nombre: _schema.menus.nombre,
            ruta: _schema.menus.ruta,
            icono: _schema.menus.icono,
            orden: _schema.menus.orden,
            esContenedor: _schema.menus.esContenedor,
            vigente: _schema.menus.vigente,
            aplicaciones: _schema.menus.aplicaciones,
            creadoEn: _schema.menus.creadoEn
        }).from(_schema.menus).where((0, _drizzleorm.eq)(_schema.menus.id, id)).limit(1);
        return row ?? null;
    }
    async createMenuItem(data) {
        const [created] = await this.db.insert(_schema.menus).values({
            moduloId: data.moduloId,
            menuPadreId: data.menuPadreId ?? null,
            nombre: data.nombre.trim(),
            ruta: data.ruta?.trim() ?? null,
            icono: data.icono?.trim() ?? null,
            orden: data.orden,
            esContenedor: data.esContenedor,
            vigente: data.vigente ?? true,
            ...data.aplicaciones ? {
                aplicaciones: data.aplicaciones
            } : {}
        }).returning();
        return created;
    }
    async updateMenuItem(id, data) {
        const updateValues = {};
        if (data.menuPadreId !== undefined) {
            updateValues.menuPadreId = data.menuPadreId;
        }
        if (data.nombre !== undefined) {
            updateValues.nombre = data.nombre.trim();
        }
        if (data.ruta !== undefined) {
            updateValues.ruta = data.ruta?.trim() ?? null;
        }
        if (data.icono !== undefined) {
            updateValues.icono = data.icono?.trim() ?? null;
        }
        if (data.orden !== undefined) {
            updateValues.orden = data.orden;
        }
        if (data.vigente !== undefined) {
            updateValues.vigente = data.vigente;
        }
        if (data.aplicaciones !== undefined) {
            updateValues.aplicaciones = data.aplicaciones;
        }
        const [updated] = await this.db.update(_schema.menus).set(updateValues).where((0, _drizzleorm.eq)(_schema.menus.id, id)).returning();
        return updated;
    }
    async deleteMenuItem(id) {
        // Si tiene hijos (opciones dentro del contenedor), desactiva también los hijos
        await this.db.update(_schema.menus).set({
            vigente: false
        }).where((0, _drizzleorm.eq)(_schema.menus.menuPadreId, id));
        await this.db.update(_schema.menus).set({
            vigente: false
        }).where((0, _drizzleorm.eq)(_schema.menus.id, id));
    }
    async getMenuTreeForRole(rolId, esAdmin) {
        // 1. Obtener módulos vigentes
        const activeModules = await this.db.select({
            id: _schema.modulos.id,
            codigo: _schema.modulos.codigo,
            nombre: _schema.modulos.nombre,
            icono: _schema.modulos.icono,
            orden: _schema.modulos.orden
        }).from(_schema.modulos).where((0, _drizzleorm.eq)(_schema.modulos.vigente, true)).orderBy(_schema.modulos.orden);
        // 2. Obtener contenedores vigentes
        const activeContainers = await this.db.select({
            id: _schema.menus.id,
            moduloId: _schema.menus.moduloId,
            nombre: _schema.menus.nombre,
            icono: _schema.menus.icono,
            orden: _schema.menus.orden,
            vigente: _schema.menus.vigente
        }).from(_schema.menus).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.menus.esContenedor, true), (0, _drizzleorm.eq)(_schema.menus.vigente, true))).orderBy(_schema.menus.orden);
        // 3. Obtener opciones vigentes
        const activeOptions = await this.db.select({
            id: _schema.menus.id,
            moduloId: _schema.menus.moduloId,
            menuPadreId: _schema.menus.menuPadreId,
            nombre: _schema.menus.nombre,
            ruta: _schema.menus.ruta,
            icono: _schema.menus.icono,
            orden: _schema.menus.orden,
            vigente: _schema.menus.vigente
        }).from(_schema.menus).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.menus.esContenedor, false), (0, _drizzleorm.eq)(_schema.menus.vigente, true), (0, _drizzleorm.sql)`'web' = ANY(${_schema.menus.aplicaciones})`)).orderBy(_schema.menus.orden);
        // 4. RF-002 V2 (Roles-Menú): el rol ve solo las opciones que tiene asignadas;
        // el Administrador ve todas
        let asignados = new Set();
        if (!esAdmin) {
            const rows = await this.db.select({
                menuId: _schema.rolMenus.menuId
            }).from(_schema.rolMenus).where((0, _drizzleorm.eq)(_schema.rolMenus.rolId, rolId));
            asignados = new Set(rows.map((r)=>r.menuId));
        }
        // 5. Filtrar opciones visibles
        const visibleOptions = activeOptions.filter((opt)=>esAdmin || asignados.has(opt.id));
        // Agrupar opciones por contenedor (menuPadreId)
        const optionsByContainer = new Map();
        for (const opt of visibleOptions){
            if (!opt.menuPadreId || !opt.ruta) continue;
            const list = optionsByContainer.get(opt.menuPadreId) ?? [];
            list.push({
                id: opt.id,
                nombre: opt.nombre,
                ruta: opt.ruta,
                icono: opt.icono,
                orden: opt.orden,
                vigente: opt.vigente
            });
            optionsByContainer.set(opt.menuPadreId, list);
        }
        // 6. Construir árbol: un contenedor solo se muestra si tiene al menos una opción visible
        // "Un contenedor se muestra si tiene al menos una opción visible."
        const tree = [];
        for (const mod of activeModules){
            const moduleContainers = activeContainers.filter((c)=>c.moduloId === mod.id);
            const visibleContainers = [];
            for (const cont of moduleContainers){
                const options = optionsByContainer.get(cont.id);
                if (options && options.length > 0) {
                    visibleContainers.push({
                        id: cont.id,
                        nombre: cont.nombre,
                        icono: cont.icono,
                        orden: cont.orden,
                        vigente: cont.vigente,
                        opciones: options
                    });
                }
            }
            // Un módulo se muestra si tiene al menos un contenedor visible
            if (visibleContainers.length > 0) {
                tree.push({
                    id: mod.id,
                    codigo: mod.codigo,
                    nombre: mod.nombre,
                    icono: mod.icono,
                    orden: mod.orden,
                    contenedores: visibleContainers
                });
            }
        }
        return tree;
    }
    constructor(db){
        this.db = db;
    }
};
MenusRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], MenusRepository);

//# sourceMappingURL=menus.repository.js.map