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
    get clasesDeDocentes () {
        return clasesDeDocentes;
    },
    get claveClases () {
        return claveClases;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../core/database/schema");
const _utils = require("../utils");
const claveClases = (personaId, fecha)=>`${personaId}|${fecha}`;
async function clasesDeDocentes(db, personaIds, fechas) {
    const resultado = new Map();
    if (personaIds.length === 0 || fechas.length === 0) return resultado;
    const fichas = await db.select({
        id: _schema.docentes.id,
        personaId: _schema.docentes.personaId
    }).from(_schema.docentes).where((0, _drizzleorm.inArray)(_schema.docentes.personaId, [
        ...personaIds
    ]));
    if (fichas.length === 0) return resultado;
    const ids = fichas.map((f)=>f.id);
    const personaDe = new Map(fichas.map((f)=>[
            f.id,
            f.personaId
        ]));
    const generadas = await db.select({
        docenteId: _schema.sesionesClase.docenteId,
        titularId: _schema.sesionesClase.docenteTitularId,
        fecha: _schema.sesionesClase.fecha,
        horaInicio: (0, _drizzleorm.sql)`COALESCE(${_schema.sesionesClase.horaInicioPlan}, ${_schema.horarios.horaInicio})::text`,
        horaFin: (0, _drizzleorm.sql)`COALESCE(${_schema.sesionesClase.horaFinPlan}, ${_schema.horarios.horaFin})::text`
    }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.sesionesClase.fecha, [
        ...fechas
    ]), (0, _drizzleorm.or)((0, _drizzleorm.inArray)(_schema.sesionesClase.docenteId, ids), (0, _drizzleorm.inArray)(_schema.sesionesClase.docenteTitularId, ids))));
    const conSesiones = new Set();
    const agregar = (docenteId, fecha, bloque)=>{
        const personaId = personaDe.get(docenteId);
        if (!personaId) return;
        const clave = claveClases(personaId, fecha);
        resultado.set(clave, [
            ...resultado.get(clave) ?? [],
            bloque
        ]);
    };
    for (const s of generadas){
        for (const docenteId of [
            s.docenteId,
            s.titularId
        ]){
            const personaId = docenteId ? personaDe.get(docenteId) : undefined;
            if (personaId) conSesiones.add(claveClases(personaId, s.fecha));
        }
        agregar(s.docenteId, s.fecha, {
            horaInicio: s.horaInicio,
            horaFin: s.horaFin
        });
    }
    const semanales = await db.select({
        docenteId: _schema.cursosSeccion.docenteId,
        diaSemana: _schema.horarios.diaSemana,
        horaInicio: _schema.horarios.horaInicio,
        horaFin: _schema.horarios.horaFin,
        desde: _schema.aniosAcademicos.fechaInicio,
        hasta: _schema.aniosAcademicos.fechaFin
    }).from(_schema.horarios).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.secciones.anioAcademicoId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.cursosSeccion.docenteId, ids), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"), (0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "en_curso"), (0, _drizzleorm.eq)(_schema.horarios.tipoBloque, "clase")));
    for (const fecha of fechas){
        const dia = (0, _utils.diaIsoDeFecha)(fecha);
        for (const h of semanales){
            if (!h.docenteId || h.diaSemana !== dia) continue;
            if (fecha < h.desde.slice(0, 10) || fecha > h.hasta.slice(0, 10)) continue;
            const personaId = personaDe.get(h.docenteId);
            if (!personaId || conSesiones.has(claveClases(personaId, fecha))) continue;
            agregar(h.docenteId, fecha, {
                horaInicio: h.horaInicio,
                horaFin: h.horaFin
            });
        }
    }
    return resultado;
}

//# sourceMappingURL=clases-docente.query.js.map