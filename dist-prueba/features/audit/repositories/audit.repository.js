"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditRepository", {
    enumerable: true,
    get: function() {
        return AuditRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _utils = require("../../../common/utils");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _auditconstants = require("../constants/audit.constants");
const _auditdateutil = require("../utils/audit-date.util");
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
let AuditRepository = class AuditRepository {
    async findAll(filters) {
        let tablas = null;
        let entidadFiltro = null;
        if (filters.entidad && filters.entidad.trim() !== "") {
            const trimmed = filters.entidad.trim().toLowerCase();
            const mappedTables = _auditconstants.MODULE_TABLES_MAP[trimmed];
            if (mappedTables && mappedTables.length > 0) {
                tablas = mappedTables;
            } else {
                entidadFiltro = trimmed;
            }
        }
        const payload = {
            fechaInicio: filters.startDate,
            fechaFin: filters.endDate,
            usuario: filters.usuario?.trim() || null,
            accion: filters.accion?.trim() || null,
            tablas,
            entidad: entidadFiltro,
            cursorFecha: filters.cursorFecha ?? null,
            cursorId: filters.cursorId ?? null,
            limit: filters.limit
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_bitacora_auditoria(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const jsonResult = result.rows?.[0]?.resultado ?? {};
        const data = (jsonResult.data ?? []).map((r)=>({
                id: Number(r.id),
                usuarioId: r.usuarioId ?? null,
                usuarioNombre: r.usuarioNombre ?? null,
                accion: r.accion,
                tabla: r.tabla,
                registroId: r.registroId ?? null,
                valorAnterior: r.valorAnterior ?? null,
                valorNuevo: r.valorNuevo ?? null,
                direccionIp: r.direccionIp ?? null,
                registradoEn: (0, _auditdateutil.formatRecordTimestamp)(r.registradoEn)
            }));
        const hasMore = Boolean(jsonResult.hasMore);
        const nextCursor = hasMore && jsonResult.nextCursorFecha && jsonResult.nextCursorId != null ? (0, _utils.encodeCursor)({
            registradoEn: jsonResult.nextCursorFecha,
            id: Number(jsonResult.nextCursorId)
        }) : null;
        return {
            data,
            nextCursor,
            hasMore
        };
    }
    async findById(id) {
        const [row] = await this.db.select({
            id: _schema.bitacoraAuditoria.id,
            usuarioId: _schema.bitacoraAuditoria.usuarioId,
            usuarioNombre: _schema.usuarios.nombreUsuario,
            accion: _schema.bitacoraAuditoria.accion,
            tabla: _schema.bitacoraAuditoria.tabla,
            registroId: _schema.bitacoraAuditoria.registroId,
            valorAnterior: _schema.bitacoraAuditoria.valorAnterior,
            valorNuevo: _schema.bitacoraAuditoria.valorNuevo,
            direccionIp: _schema.bitacoraAuditoria.direccionIp,
            registradoEn: _schema.bitacoraAuditoria.registradoEn
        }).from(_schema.bitacoraAuditoria).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.bitacoraAuditoria.usuarioId, _schema.usuarios.id)).where((0, _drizzleorm.eq)(_schema.bitacoraAuditoria.id, id)).limit(1);
        if (!row) {
            return null;
        }
        return {
            ...row,
            valorAnterior: row.valorAnterior,
            valorNuevo: row.valorNuevo
        };
    }
    constructor(db){
        this.db = db;
    }
};
AuditRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AuditRepository);

//# sourceMappingURL=audit.repository.js.map