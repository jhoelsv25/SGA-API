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
    get autorizacionVigenteSql () {
        return autorizacionVigenteSql;
    },
    get bimestreBloqueadoSql () {
        return bimestreBloqueadoSql;
    },
    get estadoParaModificarSql () {
        return estadoParaModificarSql;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../core/database/schema");
const hoyEnLimaSql = (0, _drizzleorm.sql)`(now() AT TIME ZONE 'America/Lima')::date`;
const autorizacionVigenteSql = (0, _drizzleorm.sql)`EXISTS (
  SELECT 1 FROM ${_schema.autorizacionesBimestre}
  WHERE ${_schema.autorizacionesBimestre.periodoId} = ${_schema.periodosAcademicos}."id"
    AND ${_schema.autorizacionesBimestre.revocadaEn} IS NULL
    AND ${_schema.autorizacionesBimestre.vigenteHasta} >= ${hoyEnLimaSql}
)`;
const bimestreBloqueadoSql = (0, _drizzleorm.sql)`(${_schema.periodosAcademicos.estado} = 'cerrado' AND NOT ${autorizacionVigenteSql})`;
const estadoParaModificarSql = (0, _drizzleorm.sql)`CASE
  WHEN ${_schema.periodosAcademicos.estado} = 'cerrado' AND ${autorizacionVigenteSql} THEN 'autorizado'
  ELSE ${_schema.periodosAcademicos.estado} END`;

//# sourceMappingURL=cierre-bimestre.sql.js.map