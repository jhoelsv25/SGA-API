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
    get CARGOS_ESTUDIANTE_APODERADO () {
        return CARGOS_ESTUDIANTE_APODERADO;
    },
    get esEstudianteSql () {
        return esEstudianteSql;
    }
});
const _drizzleorm = require("drizzle-orm");
const _fichaacademicautil = require("../../features/personas/utils/ficha-academica.util");
const CARGOS_ESTUDIANTE_APODERADO = [
    "Estudiante",
    "Apoderado(a)"
];
const lista = (valores)=>_drizzleorm.sql.join(valores.map((v)=>(0, _drizzleorm.sql)`${v}`), (0, _drizzleorm.sql)`, `);
function esEstudianteSql(personaId) {
    return (0, _drizzleorm.sql)`(EXISTS (SELECT 1 FROM estudiantes ev WHERE ev.persona_id = ${personaId}
      AND ev.eliminado_en IS NULL AND ev.estado IN (${lista(_fichaacademicautil.ESTADOS_FICHA_VIGENTE.estudiante)}))
    OR (EXISTS (SELECT 1 FROM estudiantes eh WHERE eh.persona_id = ${personaId})
      AND NOT EXISTS (SELECT 1 FROM docentes dp WHERE dp.persona_id = ${personaId})
      AND NOT EXISTS (SELECT 1 FROM persona_cargos pcp JOIN cargos cp ON cp.id = pcp.cargo_id
        WHERE pcp.persona_id = ${personaId} AND pcp.vigente
          AND cp.nombre NOT IN (${lista(CARGOS_ESTUDIANTE_APODERADO)}))))`;
}

//# sourceMappingURL=es-estudiante.sql.js.map