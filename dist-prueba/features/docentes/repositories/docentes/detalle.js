"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "obtenerDetalle", {
    enumerable: true,
    get: function() {
        return obtenerDetalle;
    }
});
const _drizzleorm = require("drizzle-orm");
const RESUMEN_VACIO = {
    total: 0,
    cumplidas: 0,
    parciales: 0,
    noCumplidas: 0,
    justificadas: 0,
    pendientes: 0,
    minutosPerdidos: 0
};
const CONTEOS_VACIOS = {
    cursos: 0,
    tutorias: 0,
    horasPlan: 0,
    bloquesHorario: 0,
    notasHorario: 0,
    observacionesAula: 0
};
async function obtenerDetalle(deps, docente, vista = "todo") {
    const result = await deps.db.execute((0, _drizzleorm.sql)`
    SELECT fn_obtener_detalle_docente(${docente.id}::uuid, ${vista}::text) AS resultado
  `);
    const payload = result.rows?.[0]?.resultado;
    return {
        docente,
        anioAcademico: payload?.anioAcademico ?? null,
        conteos: payload?.conteos ?? CONTEOS_VACIOS,
        cargaActual: payload?.cargaActual ?? [],
        tutorias: payload?.tutorias ?? [],
        horarioSemanal: payload?.horarioSemanal ?? [],
        resumenSesiones: payload?.resumenSesiones ?? RESUMEN_VACIO,
        ultimasSesiones: payload?.ultimasSesiones ?? [],
        ultimasObservaciones: payload?.ultimasObservaciones ?? [],
        observacionesHorario: payload?.observacionesHorario ?? []
    };
}

//# sourceMappingURL=detalle.js.map