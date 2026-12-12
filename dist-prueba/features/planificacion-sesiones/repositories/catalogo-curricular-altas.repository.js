"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogoCurricularAltasRepository", {
    enumerable: true,
    get: function() {
        return CatalogoCurricularAltasRepository;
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
const TABLAS = {
    competencia: _schema.competenciasCurriculares,
    capacidad: _schema.capacidadesCurriculares,
    enfoque: _schema.enfoquesTransversales,
    valor: _schema.enfoquesValores
};
let CatalogoCurricularAltasRepository = class CatalogoCurricularAltasRepository {
    async areaId(codigo) {
        const [fila] = await this.db.select({
            id: _schema.areasCurriculares.id
        }).from(_schema.areasCurriculares).where((0, _drizzleorm.eq)(_schema.areasCurriculares.codigo, codigo)).limit(1);
        return fila?.id ?? null;
    }
    /** `null` si no existe. */ async elemento(nivel, id) {
        const tabla = TABLAS[nivel];
        const [fila] = await this.db.select({
            nombre: tabla.nombre,
            activo: tabla.activo
        }).from(tabla).where((0, _drizzleorm.eq)(tabla.id, id)).limit(1);
        return fila ?? null;
    }
    /** Nombres ya usados entre los hermanos del elemento nuevo. */ async nombres(nuevo) {
        const tabla = TABLAS[nuevo.nivel];
        const filtro = nuevo.nivel === "capacidad" ? (0, _drizzleorm.eq)(_schema.capacidadesCurriculares.competenciaId, nuevo.padreId) : nuevo.nivel === "valor" ? (0, _drizzleorm.eq)(_schema.enfoquesValores.enfoqueId, nuevo.padreId) : undefined;
        const filas = await this.db.select({
            nombre: tabla.nombre
        }).from(tabla).where((0, _drizzleorm.and)(filtro));
        return filas.map((f)=>f.nombre);
    }
    async insertar(nuevo) {
        const { nombre } = nuevo;
        switch(nuevo.nivel){
            case "competencia":
                {
                    const [fila] = await this.db.insert(_schema.competenciasCurriculares).values({
                        nombre,
                        tipo: nuevo.areaId ? "area" : "transversal",
                        areaId: nuevo.areaId,
                        numero: (0, _drizzleorm.sql)`(SELECT coalesce(max(numero), 0) + 1 FROM competencias_curriculares)`
                    }).returning({
                        id: _schema.competenciasCurriculares.id
                    });
                    return fila.id;
                }
            case "capacidad":
                {
                    const [fila] = await this.db.insert(_schema.capacidadesCurriculares).values({
                        nombre,
                        competenciaId: nuevo.padreId,
                        orden: (0, _drizzleorm.sql)`(SELECT coalesce(max(orden), 0) + 1 FROM capacidades_curriculares WHERE competencia_id = ${nuevo.padreId})`
                    }).returning({
                        id: _schema.capacidadesCurriculares.id
                    });
                    return fila.id;
                }
            case "enfoque":
                {
                    const [fila] = await this.db.insert(_schema.enfoquesTransversales).values({
                        nombre,
                        orden: (0, _drizzleorm.sql)`(SELECT coalesce(max(orden), 0) + 1 FROM enfoques_transversales)`
                    }).returning({
                        id: _schema.enfoquesTransversales.id
                    });
                    return fila.id;
                }
            case "valor":
                {
                    const [fila] = await this.db.insert(_schema.enfoquesValores).values({
                        nombre,
                        enfoqueId: nuevo.padreId,
                        orden: (0, _drizzleorm.sql)`(SELECT coalesce(max(orden), 0) + 1 FROM enfoques_valores WHERE enfoque_id = ${nuevo.padreId})`
                    }).returning({
                        id: _schema.enfoquesValores.id
                    });
                    return fila.id;
                }
        }
    }
    async cambiarActivo(nivel, id, activo) {
        const tabla = TABLAS[nivel];
        await this.db.update(tabla).set({
            activo
        }).where((0, _drizzleorm.eq)(tabla.id, id));
    }
    constructor(db){
        this.db = db;
    }
};
CatalogoCurricularAltasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CatalogoCurricularAltasRepository);

//# sourceMappingURL=catalogo-curricular-altas.repository.js.map