"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SolicitudesKioskoRepository", {
    enumerable: true,
    get: function() {
        return SolicitudesKioskoRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _constants = require("../constants");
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
let SolicitudesKioskoRepository = class SolicitudesKioskoRepository {
    async findAll() {
        const filas = await this.db.select({
            id: _schema.solicitudesKiosko.id,
            codigo: _schema.solicitudesKiosko.codigo,
            // Número visible del equipo: orden de llegada. Las solicitudes no se borran.
            numero: (0, _drizzleorm.sql)`row_number() OVER (ORDER BY ${_schema.solicitudesKiosko.solicitadoEn}, ${_schema.solicitudesKiosko.id})`.mapWith(Number),
            estado: _schema.solicitudesKiosko.estado,
            equipoId: _schema.solicitudesKiosko.equipoId,
            equipoNombre: _schema.equiposAutorizados.nombre,
            nombre: _schema.solicitudesKiosko.nombre,
            ubicacion: _schema.equiposAutorizados.ubicacion,
            proposito: _schema.equiposAutorizados.proposito,
            usuariosPermitidos: _schema.equiposAutorizados.usuariosPermitidos,
            ultimoAcceso: _schema.equiposAutorizados.ultimoAcceso,
            vigente: (0, _drizzleorm.sql)`COALESCE(${_schema.solicitudesKiosko.estado} = ${_constants.ESTADO_SOLICITUD_KIOSKO.APROBADA}
          AND ${_schema.equiposAutorizados.autorizado} AND ${_schema.equiposAutorizados.activo}
          AND ${_schema.equiposAutorizados.tokenAutorizacion} = ${_schema.solicitudesKiosko.secretoHash}, false)`,
            solicitadoEn: _schema.solicitudesKiosko.solicitadoEn,
            ultimaConsultaEn: _schema.solicitudesKiosko.ultimaConsultaEn,
            resueltoEn: _schema.solicitudesKiosko.resueltoEn
        }).from(_schema.solicitudesKiosko).leftJoin(_schema.equiposAutorizados, (0, _drizzleorm.eq)(_schema.equiposAutorizados.id, _schema.solicitudesKiosko.equipoId)).orderBy(_schema.solicitudesKiosko.estado, (0, _drizzleorm.desc)(_schema.solicitudesKiosko.solicitadoEn));
        return filas.map((f)=>({
                ...f,
                estado: f.estado
            }));
    }
    async findById(id) {
        const [fila] = await this.db.select().from(_schema.solicitudesKiosko).where((0, _drizzleorm.eq)(_schema.solicitudesKiosko.id, id)).limit(1);
        return fila ?? null;
    }
    async findBySecretoHash(secretoHash) {
        const [fila] = await this.db.select().from(_schema.solicitudesKiosko).where((0, _drizzleorm.eq)(_schema.solicitudesKiosko.secretoHash, secretoHash)).limit(1);
        return fila ?? null;
    }
    /** Posición de la solicitud por orden de llegada («Kiosko 1», «Kiosko 2»…). */ async numeroDe(secretoHash) {
        const [fila] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.solicitudesKiosko).where((0, _drizzleorm.sql)`(solicitado_en, id) <= (SELECT solicitado_en, id FROM solicitudes_kiosko WHERE secreto_hash = ${secretoHash})`);
        return Number(fila?.total ?? 0);
    }
    /** Pendientes de equipos que consultaron en las últimas 24 horas. */ async contarPendientesActivas() {
        const [fila] = await this.db.select({
            total: (0, _drizzleorm.count)()
        }).from(_schema.solicitudesKiosko).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.solicitudesKiosko.estado, _constants.ESTADO_SOLICITUD_KIOSKO.PENDIENTE), (0, _drizzleorm.gt)(_schema.solicitudesKiosko.ultimaConsultaEn, (0, _drizzleorm.sql)`now() - interval '24 hours'`)));
        return Number(fila?.total ?? 0);
    }
    async crear(codigo, secretoHash) {
        // Dos pestañas pueden registrar a la vez el mismo secreto
        await this.db.insert(_schema.solicitudesKiosko).values({
            codigo,
            secretoHash
        }).onConflictDoNothing({
            target: _schema.solicitudesKiosko.secretoHash
        });
    }
    async registrarConsulta(id) {
        await this.db.update(_schema.solicitudesKiosko).set({
            ultimaConsultaEn: (0, _drizzleorm.sql)`now()`
        }).where((0, _drizzleorm.eq)(_schema.solicitudesKiosko.id, id));
    }
    async reabrir(id) {
        await this.db.update(_schema.solicitudesKiosko).set({
            estado: _constants.ESTADO_SOLICITUD_KIOSKO.PENDIENTE,
            equipoId: null,
            resueltoEn: null,
            resueltoPor: null,
            ultimaConsultaEn: (0, _drizzleorm.sql)`now()`
        }).where((0, _drizzleorm.eq)(_schema.solicitudesKiosko.id, id));
    }
    async existeNombre(nombre, exceptoId) {
        const [otra] = await this.db.select({
            id: _schema.solicitudesKiosko.id
        }).from(_schema.solicitudesKiosko).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`lower(${_schema.solicitudesKiosko.nombre}) = lower(${nombre})`, (0, _drizzleorm.ne)(_schema.solicitudesKiosko.id, exceptoId))).limit(1);
        return Boolean(otra);
    }
    async renombrar(id, nombre) {
        await this.db.update(_schema.solicitudesKiosko).set({
            nombre
        }).where((0, _drizzleorm.eq)(_schema.solicitudesKiosko.id, id));
    }
    async resolver(id, estado, resueltoPor, equipoId) {
        await this.db.update(_schema.solicitudesKiosko).set({
            estado,
            resueltoPor,
            equipoId,
            resueltoEn: (0, _drizzleorm.sql)`now()`
        }).where((0, _drizzleorm.eq)(_schema.solicitudesKiosko.id, id));
    }
    constructor(db){
        this.db = db;
    }
};
SolicitudesKioskoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SolicitudesKioskoRepository);

//# sourceMappingURL=solicitudes-kiosko.repository.js.map