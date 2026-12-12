"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogosRepository", {
    enumerable: true,
    get: function() {
        return CatalogosRepository;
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
let CatalogosRepository = class CatalogosRepository {
    async listar(tabla) {
        if (tabla.almacen === "sesion") {
            const t = _schema.catalogoSesionOpciones;
            const filas = await this.db.select({
                id: t.id,
                codigo: t.codigo,
                nombre: t.nombre,
                orden: t.orden,
                vigenteDesde: t.vigenteDesde,
                vigenteHasta: t.vigenteHasta,
                activo: t.activo
            }).from(t).where((0, _drizzleorm.eq)(t.tipo, tabla.clave)).orderBy((0, _drizzleorm.asc)(t.orden), (0, _drizzleorm.asc)(t.nombre));
            return filas.map((f)=>({
                    ...f,
                    suspendeClases: null
                }));
        }
        const t = _schema.valoresCatalogo;
        return this.db.select({
            id: t.id,
            codigo: t.codigo,
            nombre: t.nombre,
            orden: t.orden,
            vigenteDesde: t.vigenteDesde,
            vigenteHasta: t.vigenteHasta,
            activo: t.activo,
            suspendeClases: t.suspendeClases
        }).from(t).where((0, _drizzleorm.eq)(t.lista, tabla.clave)).orderBy((0, _drizzleorm.asc)(t.orden), (0, _drizzleorm.asc)(t.nombre));
    }
    async insertar(tabla, codigo, datos) {
        const { suspendeClases, ...comunes } = datos;
        if (tabla.almacen === "sesion") {
            const [fila] = await this.db.insert(_schema.catalogoSesionOpciones).values({
                ...comunes,
                codigo,
                tipo: tabla.clave
            }).returning({
                id: _schema.catalogoSesionOpciones.id
            });
            return fila.id;
        }
        const [fila] = await this.db.insert(_schema.valoresCatalogo).values({
            ...comunes,
            suspendeClases,
            codigo,
            lista: tabla.clave
        }).returning({
            id: _schema.valoresCatalogo.id
        });
        return fila.id;
    }
    async actualizar(tabla, id, datos) {
        const { suspendeClases, ...comunes } = datos;
        if (tabla.almacen === "sesion") {
            const t = _schema.catalogoSesionOpciones;
            await this.db.update(t).set(comunes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(t.id, id), (0, _drizzleorm.eq)(t.tipo, tabla.clave)));
            return;
        }
        const t = _schema.valoresCatalogo;
        await this.db.update(t).set({
            ...comunes,
            suspendeClases,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(t.id, id), (0, _drizzleorm.eq)(t.lista, tabla.clave)));
    }
    async rolesQueAdministran(variable) {
        const [fila] = await this.db.select({
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, variable), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
        return (fila?.valor ?? "").split(",").map((rol)=>rol.trim()).filter(Boolean);
    }
    constructor(db){
        this.db = db;
    }
};
CatalogosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CatalogosRepository);

//# sourceMappingURL=catalogos.repository.js.map