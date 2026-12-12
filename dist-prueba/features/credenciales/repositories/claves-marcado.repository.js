"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get ClavesMarcadoRepository () {
        return ClavesMarcadoRepository;
    },
    get esPersonal () {
        return esPersonal;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _esestudiantesql = require("../../../common/utils/es-estudiante.sql");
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
// Columnas calificadas a mano: dentro de las subconsultas Drizzle escribiría solo "id".
const personaId = _drizzleorm.sql.raw('"personas"."id"');
const esPersonal = (0, _drizzleorm.sql)`(NOT ${(0, _esestudiantesql.esEstudianteSql)(personaId)} AND CASE
  WHEN EXISTS (SELECT 1 FROM ${_schema.docentes} d WHERE d.persona_id = ${personaId})
  THEN EXISTS (SELECT 1 FROM ${_schema.docentes} d WHERE d.persona_id = ${personaId} AND d.estado = 'activo' AND d.eliminado_en IS NULL)
  ELSE EXISTS (SELECT 1 FROM ${_schema.personaCargos} pc WHERE pc.persona_id = ${personaId} AND pc.vigente) END)`;
const columnasPersona = {
    personaId: _schema.personas.id,
    documento: _schema.personas.numeroDocumento,
    nombreCompleto: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}) || ', ' || ${_schema.personas.nombres}`
};
let ClavesMarcadoRepository = class ClavesMarcadoRepository {
    /** Personal con carné activo que todavía no tiene código. */ personalSinClave() {
        return this.db.select(columnasPersona).from(_schema.personas).innerJoin(_schema.credenciales, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, _schema.personas.id), (0, _drizzleorm.eq)(_schema.credenciales.activa, true))).leftJoin(_schema.clavesMarcado, (0, _drizzleorm.eq)(_schema.clavesMarcado.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.clavesMarcado.id), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn), esPersonal)).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
    }
    /** Personal que aún no puede recibir código porque no tiene carné activo. */ async contarPersonalSinCarne() {
        const [fila] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.personas.eliminadoEn), esPersonal, (0, _drizzleorm.sql)`NOT EXISTS (SELECT 1 FROM ${_schema.credenciales} c WHERE c.persona_id = ${personaId} AND c.activa)`));
        return fila?.total ?? 0;
    }
    async esPersonal(id) {
        const [fila] = await this.db.select({
            id: _schema.personas.id
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.id, id), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn), esPersonal)).limit(1);
        return Boolean(fila);
    }
    async codigosUsados() {
        const filas = await this.db.select({
            codigo: _schema.clavesMarcado.codigo
        }).from(_schema.clavesMarcado);
        return new Set(filas.map((f)=>f.codigo));
    }
    async codigoDePersona(id) {
        const [fila] = await this.db.select({
            codigo: _schema.clavesMarcado.codigo
        }).from(_schema.clavesMarcado).where((0, _drizzleorm.eq)(_schema.clavesMarcado.personaId, id)).limit(1);
        return fila?.codigo ?? null;
    }
    async insertar(claves) {
        await this.db.insert(_schema.clavesMarcado).values(claves);
    }
    async guardar(clave) {
        await this.db.insert(_schema.clavesMarcado).values(clave).onConflictDoUpdate({
            target: _schema.clavesMarcado.personaId,
            set: {
                codigo: clave.codigo,
                verificacionHash: clave.verificacionHash,
                longitudVerificacion: clave.longitudVerificacion,
                asignadaPorId: clave.asignadaPorId,
                asignadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }
        });
    }
    constructor(db){
        this.db = db;
    }
};
ClavesMarcadoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ClavesMarcadoRepository);

//# sourceMappingURL=claves-marcado.repository.js.map