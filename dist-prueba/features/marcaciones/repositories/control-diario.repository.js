"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ControlDiarioRepository", {
    enumerable: true,
    get: function() {
        return ControlDiarioRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _esestudiantesql = require("../../../common/utils/es-estudiante.sql");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _sesionessharedhelper = require("../../sesiones-clase/repositories/sesiones-shared.helper");
const _clasesdocentequery = require("./clases-docente.query");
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
let ControlDiarioRepository = class ControlDiarioRepository {
    /**
   * Docentes activos y administrativos con cargo vigente (nunca estudiantes). Con `incluir` se suman quienes
   * marcaron ese día aunque ya no estén activos. Con `soloPersonaId` busca una sola ficha de personal.
   */ async personal(incluir = [], soloPersonaId) {
        const extra = incluir.length ? (0, _drizzleorm.sql)`OR p.id IN (${_drizzleorm.sql.join(incluir.map((id)=>(0, _drizzleorm.sql)`${id}::uuid`), (0, _drizzleorm.sql)`, `)})` : (0, _drizzleorm.sql)``;
        const filtro = soloPersonaId ? (0, _drizzleorm.sql)`p.id = ${soloPersonaId}::uuid AND (
          EXISTS (SELECT 1 FROM docentes d WHERE d.persona_id = p.id)
          OR EXISTS (SELECT 1 FROM persona_cargos pc WHERE pc.persona_id = p.id))` : (0, _drizzleorm.sql)`(
          EXISTS (SELECT 1 FROM docentes d WHERE d.persona_id = p.id AND d.estado = 'activo' AND d.eliminado_en IS NULL)
          OR (p.eliminado_en IS NULL AND EXISTS (SELECT 1 FROM persona_cargos pc WHERE pc.persona_id = p.id AND pc.vigente))
          ${extra})`;
        const { rows } = await this.db.execute((0, _drizzleorm.sql)`
      SELECT p.id AS "personaId",
             TRIM(p.apellido_paterno || ' ' || COALESCE(p.apellido_materno, '') || ', ' || p.nombres) AS "nombreCompleto",
             p.foto_url AS "fotoUrl",
             CASE WHEN EXISTS (SELECT 1 FROM docentes d WHERE d.persona_id = p.id)
                  THEN 'docentes' ELSE 'administrativos' END AS "tipoPersona"
      FROM personas p
      WHERE NOT ${(0, _esestudiantesql.esEstudianteSql)(_drizzleorm.sql.raw("p.id"))} AND ${filtro}
      ORDER BY p.apellido_paterno, p.apellido_materno, p.nombres
    `);
        return rows;
    }
    clases(personaIds, fechas) {
        return (0, _clasesdocentequery.clasesDeDocentes)(this.db, personaIds, fechas);
    }
    /** Sesiones de clase de esas personas en esas fechas, agrupadas por persona y fecha. */ async sesiones(personaIds, fechas) {
        const resultado = new Map();
        if (personaIds.length === 0 || fechas.length === 0) return resultado;
        const fichas = await this.db.select({
            id: _schema.docentes.id,
            personaId: _schema.docentes.personaId
        }).from(_schema.docentes).where((0, _drizzleorm.inArray)(_schema.docentes.personaId, [
            ...personaIds
        ]));
        if (fichas.length === 0) return resultado;
        const personaDe = new Map(fichas.map((f)=>[
                f.id,
                f.personaId
            ]));
        const filas = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.sesionesClase.docenteId, [
            ...personaDe.keys()
        ]), (0, _drizzleorm.inArray)(_schema.sesionesClase.fecha, [
            ...fechas
        ]))).orderBy(...(0, _sesionessharedhelper.ordenDelDia)());
        for (const fila of filas){
            const sesion = (0, _sesionessharedhelper.mapearSesionDto)(fila);
            const clave = (0, _clasesdocentequery.claveClases)(personaDe.get(sesion.docenteId), sesion.fecha);
            resultado.set(clave, [
                ...resultado.get(clave) ?? [],
                sesion
            ]);
        }
        return resultado;
    }
    constructor(db){
        this.db = db;
    }
};
ControlDiarioRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ControlDiarioRepository);

//# sourceMappingURL=control-diario.repository.js.map