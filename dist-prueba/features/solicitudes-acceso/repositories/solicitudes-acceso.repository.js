"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SolicitudesAccesoRepository", {
    enumerable: true,
    get: function() {
        return SolicitudesAccesoRepository;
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
const nombrePersonaSql = (0, _drizzleorm.sql)`TRIM(${_schema.personas.apellidoPaterno} || CASE WHEN NULLIF(BTRIM(COALESCE(${_schema.personas.apellidoMaterno}, '')), '') IS NULL THEN '' ELSE ' ' || BTRIM(${_schema.personas.apellidoMaterno}) END || ', ' || ${_schema.personas.nombres})`;
let SolicitudesAccesoRepository = class SolicitudesAccesoRepository {
    consultaBase() {
        const atendidoPorNombreSql = (0, _drizzleorm.sql)`(
      SELECT TRIM(p2.apellido_paterno || CASE WHEN NULLIF(BTRIM(COALESCE(p2.apellido_materno, '')), '') IS NULL THEN '' ELSE ' ' || BTRIM(p2.apellido_materno) END || ', ' || p2.nombres)
      FROM usuarios u2
      JOIN personas p2 ON p2.id = u2.persona_id
      WHERE u2.id = ${_schema.solicitudesAcceso.atendidoPorId}
      LIMIT 1
    )`;
        return this.db.select({
            id: _schema.solicitudesAcceso.id,
            tipo: _schema.solicitudesAcceso.tipo,
            personaId: _schema.solicitudesAcceso.personaId,
            usuarioId: _schema.solicitudesAcceso.usuarioId,
            nombreCompleto: nombrePersonaSql,
            documento: _schema.personas.numeroDocumento,
            nombreUsuario: _schema.usuarios.nombreUsuario,
            estado: _schema.solicitudesAcceso.estado,
            detalle: _schema.solicitudesAcceso.detalle,
            observacion: _schema.solicitudesAcceso.observacion,
            atendidoPorId: _schema.solicitudesAcceso.atendidoPorId,
            atendidoPorNombre: atendidoPorNombreSql,
            atendidoEn: (0, _drizzleorm.sql)`${_schema.solicitudesAcceso.atendidoEn}::text`,
            creadoEn: (0, _drizzleorm.sql)`${_schema.solicitudesAcceso.creadoEn}::text`
        }).from(_schema.solicitudesAcceso).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.solicitudesAcceso.personaId)).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.solicitudesAcceso.usuarioId));
    }
    async findById(id) {
        const [fila] = await this.consultaBase().where((0, _drizzleorm.eq)(_schema.solicitudesAcceso.id, id)).limit(1);
        return fila ? fila : null;
    }
    async findPendiente(personaId, tipo) {
        const [fila] = await this.consultaBase().where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.solicitudesAcceso.personaId, personaId), (0, _drizzleorm.eq)(_schema.solicitudesAcceso.tipo, tipo), (0, _drizzleorm.eq)(_schema.solicitudesAcceso.estado, "pendiente"))).limit(1);
        return fila ? fila : null;
    }
    async crear(datos) {
        const [creada] = await this.db.insert(_schema.solicitudesAcceso).values({
            tipo: datos.tipo,
            personaId: datos.personaId,
            usuarioId: datos.usuarioId,
            estado: "pendiente",
            detalle: datos.detalle ?? null
        }).returning({
            id: _schema.solicitudesAcceso.id
        });
        const fila = await this.findById(creada.id);
        if (!fila) throw new Error("Error al recuperar la solicitud de acceso creada.");
        return fila;
    }
    async listar(filtro) {
        const condiciones = [];
        if (filtro.estado) condiciones.push((0, _drizzleorm.eq)(_schema.solicitudesAcceso.estado, filtro.estado));
        if (filtro.tipo) condiciones.push((0, _drizzleorm.eq)(_schema.solicitudesAcceso.tipo, filtro.tipo));
        const filas = await this.consultaBase().where(condiciones.length > 0 ? (0, _drizzleorm.and)(...condiciones) : undefined).orderBy((0, _drizzleorm.sql)`CASE WHEN ${_schema.solicitudesAcceso.estado} = 'pendiente' THEN 0 ELSE 1 END ASC`, (0, _drizzleorm.desc)(_schema.solicitudesAcceso.creadoEn));
        return filas;
    }
    async resolver(id, datos) {
        await this.db.update(_schema.solicitudesAcceso).set({
            estado: datos.estado,
            observacion: datos.observacion ?? null,
            atendidoPorId: datos.atendidoPorId,
            atendidoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.solicitudesAcceso.id, id));
        const fila = await this.findById(id);
        if (!fila) throw new Error("Solicitud de acceso no encontrada tras actualización.");
        return fila;
    }
    async usuariosAprobadores() {
        const filas = await this.db.selectDistinct({
            usuarioId: _schema.usuarios.id
        }).from(_schema.usuarioRoles).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.usuarioRoles.usuarioId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.roles.nombre, [
            ..._constants.ROLES_APROBADORES_ACCESO
        ]), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
        return filas.map((f)=>f.usuarioId);
    }
    constructor(db){
        this.db = db;
    }
};
SolicitudesAccesoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SolicitudesAccesoRepository);

//# sourceMappingURL=solicitudes-acceso.repository.js.map