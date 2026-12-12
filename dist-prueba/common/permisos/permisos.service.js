"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PermisosService", {
    enumerable: true,
    get: function() {
        return PermisosService;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../core/database");
const _schema = require("../../core/database/schema");
const _permisoscatalogo = require("./permisos.catalogo");
const _permisosregistro = require("./permisos.registro");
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
const VIGENCIA_MS = 15_000;
let PermisosService = class PermisosService {
    async onModuleInit() {
        await this.refrescar();
    }
    /** Vuelve a leer las variables si lo guardado ya venció. */ async refrescarSiVence() {
        if (Date.now() - this.leidoEn >= VIGENCIA_MS) await this.refrescar();
    }
    async refrescar() {
        this.leidoEn = Date.now();
        try {
            const filas = await this.db.select({
                codigo: _schema.variablesSistema.codigo,
                valor: _schema.variablesSistema.valor
            }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true), (0, _drizzleorm.like)(_schema.variablesSistema.codigo, `${_permisosregistro.PREFIJO_PERMISO}%`)));
            (0, _permisosregistro.guardarConfigurados)(new Map(filas.map((f)=>[
                    f.codigo,
                    f.valor
                ])));
        } catch (error) {
            // Se sigue con lo último leído: un fallo de la base no debe cambiar quién puede qué
            this.logger.error("No se pudieron leer los permisos", error);
        }
    }
    async nombresDeRoles() {
        const filas = await this.db.select({
            nombre: _schema.roles.nombre
        }).from(_schema.roles);
        return filas.map((f)=>f.nombre);
    }
    /** Permisos del rol con el que se está trabajando; la pantalla los usa para sus botones. */ async delRol(rol) {
        await this.refrescarSiVence();
        return Object.keys(_permisoscatalogo.CATALOGO_PERMISOS).filter((codigo)=>(0, _permisosregistro.tienePermiso)(codigo, rol));
    }
    constructor(db){
        this.db = db;
        this.logger = new _common.Logger(PermisosService.name);
        this.leidoEn = 0;
    }
};
PermisosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], PermisosService);

//# sourceMappingURL=permisos.service.js.map