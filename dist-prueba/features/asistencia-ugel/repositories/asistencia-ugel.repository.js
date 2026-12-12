"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaUgelRepository", {
    enumerable: true,
    get: function() {
        return AsistenciaUgelRepository;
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
const nombre = (0, _drizzleorm.sql)`TRIM(${_schema.personas.apellidoPaterno} || ' ' || COALESCE(${_schema.personas.apellidoMaterno}, '') || ', ' || ${_schema.personas.nombres})`;
let AsistenciaUgelRepository = class AsistenciaUgelRepository {
    /**
   * La norma alcanza a profesores y auxiliares de educación. Profesores: ficha docente (sin practicantes) con
   * vínculo en el periodo. Auxiliares: cargo vigente «Auxiliar de educación».
   */ async servidores(desde, hasta, personaId) {
        const solo = personaId ? (0, _drizzleorm.sql)`AND p.id = ${personaId}::uuid` : (0, _drizzleorm.sql)``;
        const { rows } = await this.db.execute((0, _drizzleorm.sql)`
      SELECT p.id AS "personaId", p.numero_documento AS dni,
             TRIM(p.apellido_paterno || ' ' || COALESCE(p.apellido_materno, '') || ', ' || p.nombres) AS "nombreCompleto",
             CASE WHEN d.id IS NOT NULL THEN 'docentes' ELSE 'administrativos' END AS "tipoTurno",
             c.nombre AS cargo, d.tipo_contrato AS condicion, d.jornada_horas AS jornada,
             d.fecha_ingreso::text AS "fechaIngreso", d.fecha_cese::text AS "fechaCese"
      FROM personas p
      LEFT JOIN docentes d ON d.persona_id = p.id AND d.eliminado_en IS NULL
        AND d.tipo_contrato <> 'practicante' AND d.fecha_ingreso <= ${hasta}::date
        AND (d.fecha_cese >= ${desde}::date OR (d.fecha_cese IS NULL AND d.estado = 'activo'))
      LEFT JOIN persona_cargos pc ON pc.persona_id = p.id AND pc.vigente
      LEFT JOIN cargos c ON c.id = pc.cargo_id
      WHERE (d.id IS NOT NULL OR (p.eliminado_en IS NULL AND c.nombre ILIKE 'auxiliar de educaci%'))
        AND NOT ${(0, _esestudiantesql.esEstudianteSql)(_drizzleorm.sql.raw("p.id"))} ${solo}
      ORDER BY p.apellido_paterno, p.apellido_materno, p.nombres
    `);
        return rows;
    }
    async practicantes(desde, hasta) {
        const { rows } = await this.db.execute((0, _drizzleorm.sql)`
      SELECT COUNT(*)::int AS total FROM docentes d
      WHERE d.eliminado_en IS NULL AND d.tipo_contrato = 'practicante' AND d.estado = 'activo'
        AND d.fecha_ingreso <= ${hasta}::date AND (d.fecha_cese IS NULL OR d.fecha_cese >= ${desde}::date)
    `);
        return Number(rows[0]?.total ?? 0);
    }
    /** Justificaciones que tocan el rango. */ async novedades(desde, hasta, opciones = {}) {
        const filas = await this.db.select({
            n: _schema.asistenciaNovedades,
            nombreCompleto: nombre
        }).from(_schema.asistenciaNovedades).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.asistenciaNovedades.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.lte)(_schema.asistenciaNovedades.fechaDesde, hasta), (0, _drizzleorm.gte)(_schema.asistenciaNovedades.fechaHasta, desde), opciones.personaId ? (0, _drizzleorm.eq)(_schema.asistenciaNovedades.personaId, opciones.personaId) : undefined, opciones.incluirAnuladas ? undefined : (0, _drizzleorm.eq)(_schema.asistenciaNovedades.anulada, false))).orderBy((0, _drizzleorm.asc)(_schema.asistenciaNovedades.fechaDesde), (0, _drizzleorm.asc)(_schema.personas.apellidoPaterno));
        return filas.map((f)=>this.mapear(f.n, f.nombreCompleto));
    }
    async porId(id) {
        const [f] = await this.db.select({
            n: _schema.asistenciaNovedades,
            nombreCompleto: nombre
        }).from(_schema.asistenciaNovedades).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.asistenciaNovedades.personaId)).where((0, _drizzleorm.eq)(_schema.asistenciaNovedades.id, id));
        return f ? this.mapear(f.n, f.nombreCompleto) : null;
    }
    async crear(dto, usuarioId) {
        const [fila] = await this.db.insert(_schema.asistenciaNovedades).values({
            personaId: dto.personaId,
            tipo: dto.tipo,
            fechaDesde: dto.fechaDesde,
            fechaHasta: dto.fechaHasta,
            minutos: dto.minutos ?? null,
            marcaOmitida: dto.tipo === "omision_justificada" ? dto.marcaOmitida ?? null : null,
            documento: dto.documento.trim(),
            observacion: dto.observacion?.trim() || null,
            presentadoEn: dto.presentadoEn?.replace("T", " ") ?? null,
            registradoPorId: usuarioId
        }).returning({
            id: _schema.asistenciaNovedades.id
        });
        return fila.id;
    }
    async anular(id, motivo, usuarioId) {
        await this.db.update(_schema.asistenciaNovedades).set({
            anulada: true,
            anuladaPorId: usuarioId,
            anuladaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            motivoAnulacion: motivo
        }).where((0, _drizzleorm.eq)(_schema.asistenciaNovedades.id, id));
    }
    mapear(n, nombreCompleto) {
        return {
            id: n.id,
            personaId: n.personaId,
            nombreCompleto,
            tipo: n.tipo,
            fechaDesde: n.fechaDesde,
            fechaHasta: n.fechaHasta,
            minutos: n.minutos,
            marcaOmitida: n.marcaOmitida,
            documento: n.documento,
            observacion: n.observacion,
            anulada: n.anulada,
            motivoAnulacion: n.motivoAnulacion
        };
    }
    constructor(db){
        this.db = db;
    }
};
AsistenciaUgelRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AsistenciaUgelRepository);

//# sourceMappingURL=asistencia-ugel.repository.js.map