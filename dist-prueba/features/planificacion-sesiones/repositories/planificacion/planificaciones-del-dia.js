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
    get agregarComentario () {
        return agregarComentario;
    },
    get cambiarEstado () {
        return cambiarEstado;
    },
    get comentariosDe () {
        return comentariosDe;
    },
    get competenciasDe () {
        return competenciasDe;
    },
    get guardar () {
        return guardar;
    },
    get guardarVerificacion () {
        return guardarVerificacion;
    },
    get momentosDe () {
        return momentosDe;
    },
    get periodoDeFecha () {
        return periodoDeFecha;
    },
    get planificacionesDelDia () {
        return planificacionesDelDia;
    },
    get sesion () {
        return sesion;
    },
    get sesionDeBloque () {
        return sesionDeBloque;
    },
    get sesionesConPlanificacion () {
        return sesionesConPlanificacion;
    },
    get verificacionDeSesion () {
        return verificacionDeSesion;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _shared = require("./shared");
const _base = require("./base");
const _cierrebimestresql = require("../../../cierre-bimestre/cierre-bimestre.sql");
async function planificacionesDelDia(deps, fecha) {
    return await (0, _base.base)(deps).where((0, _drizzleorm.eq)(_schema.planificacionesSesion.fecha, fecha));
}
async function competenciasDe(deps, planificacionId) {
    const filas = await deps.db.select().from(_schema.planificacionesCompetencias).where((0, _drizzleorm.eq)(_schema.planificacionesCompetencias.planificacionId, planificacionId)).orderBy((0, _drizzleorm.asc)(_schema.planificacionesCompetencias.orden));
    return filas.map((f)=>({
            orden: f.orden,
            competenciaId: f.competenciaId,
            competenciaTexto: f.competenciaTexto,
            capacidades: f.capacidades,
            desempenos: f.desempenos,
            campoTematico: f.campoTematico
        }));
}
async function momentosDe(deps, planificacionId) {
    const filas = await deps.db.select().from(_schema.planificacionesMomentos).where((0, _drizzleorm.eq)(_schema.planificacionesMomentos.planificacionId, planificacionId));
    return filas.map((f)=>({
            momento: f.momento,
            actividades: f.actividades,
            minutos: f.minutos
        }));
}
async function comentariosDe(deps, planificacionId) {
    const nombre = (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno})`;
    return await deps.db.select({
        id: _schema.planificacionesComentarios.id,
        usuarioId: _schema.planificacionesComentarios.usuarioId,
        autor: nombre,
        texto: _schema.planificacionesComentarios.texto,
        creadoEn: (0, _drizzleorm.sql)`${_schema.planificacionesComentarios.creadoEn}::text`
    }).from(_schema.planificacionesComentarios).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.planificacionesComentarios.usuarioId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).where((0, _drizzleorm.eq)(_schema.planificacionesComentarios.planificacionId, planificacionId)).orderBy((0, _drizzleorm.asc)(_schema.planificacionesComentarios.creadoEn));
}
async function guardar(deps, datos, existenteId) {
    return await deps.db.transaction(async (tx)=>{
        const valores = {
            docenteId: datos.docenteId,
            cursoSeccionId: datos.cursoSeccionId,
            horarioId: datos.horarioId,
            fecha: datos.fecha,
            numero: datos.numero,
            unidad: datos.unidad,
            titulo: datos.titulo,
            proposito: datos.proposito,
            evidencia: datos.evidencia,
            criterios: datos.criterios,
            criteriosDescripcion: datos.criteriosDescripcion,
            finalidad: datos.finalidad,
            instrumentoCodigo: datos.instrumentoCodigo,
            competenciasTransversales: datos.competenciasTransversales,
            enfoques: datos.enfoques,
            materiales: datos.materiales,
            referencias: datos.referencias,
            producto: datos.producto,
            coordinador: datos.coordinador,
            acuerdos: datos.acuerdos,
            mapaVisual: datos.mapaVisual,
            mapaVisualTitulo: datos.mapaVisualTitulo,
            autoguardado: datos.autoguardado,
            seccionesAdicionales: datos.seccionesAdicionales,
            estado: datos.estado,
            copiadaDeId: datos.copiadaDeId
        };
        let id = existenteId;
        if (id) {
            await tx.update(_schema.planificacionesSesion).set({
                ...valores,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.planificacionesSesion.id, id));
            await tx.delete(_schema.planificacionesCompetencias).where((0, _drizzleorm.eq)(_schema.planificacionesCompetencias.planificacionId, id));
            await tx.delete(_schema.planificacionesMomentos).where((0, _drizzleorm.eq)(_schema.planificacionesMomentos.planificacionId, id));
        } else {
            const [fila] = await tx.insert(_schema.planificacionesSesion).values(valores).returning({
                id: _schema.planificacionesSesion.id
            });
            id = fila.id;
        }
        if (datos.competencias.length > 0) {
            await tx.insert(_schema.planificacionesCompetencias).values(datos.competencias.map((c, i)=>({
                    planificacionId: id,
                    orden: i + 1,
                    competenciaId: c.competenciaId,
                    competenciaTexto: c.competenciaTexto,
                    capacidades: c.capacidades,
                    desempenos: c.desempenos,
                    campoTematico: c.campoTematico
                })));
        }
        if (datos.momentos.length > 0) {
            await tx.insert(_schema.planificacionesMomentos).values(datos.momentos.map((m)=>({
                    planificacionId: id,
                    momento: m.momento,
                    actividades: m.actividades,
                    minutos: m.minutos
                })));
        }
        return id;
    });
}
async function cambiarEstado(deps, id, estado, sesionClaseId) {
    await deps.db.update(_schema.planificacionesSesion).set({
        estado,
        ...sesionClaseId ? {
            sesionClaseId
        } : {},
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.eq)(_schema.planificacionesSesion.id, id));
}
async function agregarComentario(deps, planificacionId, usuarioId, texto) {
    const [fila] = await deps.db.insert(_schema.planificacionesComentarios).values({
        planificacionId,
        usuarioId,
        texto
    }).returning({
        id: _schema.planificacionesComentarios.id
    });
    return fila.id;
}
async function periodoDeFecha(deps, fecha) {
    const [fila] = await deps.db.select({
        id: _schema.periodosAcademicos.id,
        estado: _cierrebimestresql.estadoParaModificarSql,
        nombre: _schema.periodosAcademicos.nombre
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaInicio} <= ${fecha}`, (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaFin} >= ${fecha}`)).limit(1);
    return fila ?? null;
}
async function sesionDeBloque(deps, horarioId, fecha) {
    const [fila] = await deps.db.select({
        id: _schema.sesionesClase.id,
        estado: _schema.sesionesClase.estado,
        docenteId: _schema.sesionesClase.docenteId
    }).from(_schema.sesionesClase).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, horarioId), (0, _drizzleorm.eq)(_schema.sesionesClase.fecha, fecha))).limit(1);
    return fila ?? null;
}
async function sesion(deps, id) {
    const [fila] = await deps.db.select({
        id: _schema.sesionesClase.id,
        estado: _schema.sesionesClase.estado,
        docenteId: _schema.sesionesClase.docenteId,
        horarioId: _schema.sesionesClase.horarioId,
        fecha: (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha}::text`,
        horaInicioReal: (0, _drizzleorm.sql)`${_schema.sesionesClase.horaInicioReal}::text`,
        horaFinReal: (0, _drizzleorm.sql)`${_schema.sesionesClase.horaFinReal}::text`
    }).from(_schema.sesionesClase).where((0, _drizzleorm.eq)(_schema.sesionesClase.id, id)).limit(1);
    return fila ?? null;
}
async function verificacionDeSesion(deps, sesionId) {
    const [fila] = await deps.db.select({
        id: _schema.sesionesVerificacionAula.id,
        enAula: _schema.sesionesVerificacionAula.enAula,
        horaInicio: (0, _drizzleorm.sql)`${_schema.sesionesVerificacionAula.horaInicio}::text`,
        horaFin: (0, _drizzleorm.sql)`${_schema.sesionesVerificacionAula.horaFin}::text`,
        observacion: _schema.sesionesVerificacionAula.observacion,
        usuarioId: _schema.sesionesVerificacionAula.usuarioId
    }).from(_schema.sesionesVerificacionAula).where((0, _drizzleorm.eq)(_schema.sesionesVerificacionAula.sesionClaseId, sesionId)).limit(1);
    return fila ?? null;
}
async function guardarVerificacion(deps, sesionClaseId, datos) {
    await deps.db.insert(_schema.sesionesVerificacionAula).values({
        sesionClaseId,
        ...datos
    }).onConflictDoUpdate({
        target: _schema.sesionesVerificacionAula.sesionClaseId,
        set: {
            ...datos,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }
    });
}
async function sesionesConPlanificacion(deps, fecha) {
    return await deps.db.select({
        sesionId: _schema.sesionesClase.id,
        estadoSesion: _schema.sesionesClase.estado,
        horaInicio: (0, _drizzleorm.sql)`${_schema.sesionesClase.horaInicioPlan}::text`,
        horaFin: (0, _drizzleorm.sql)`${_schema.sesionesClase.horaFinPlan}::text`,
        docenteNombre: _shared.nombrePersona,
        cursoNombre: _schema.cursos.nombre,
        seccionNombre: _schema.secciones.nombre,
        gradoNombre: _schema.grados.nombre,
        planificacionId: _schema.planificacionesSesion.id,
        planificacionEstado: _schema.planificacionesSesion.estado,
        planificacionTitulo: _schema.planificacionesSesion.titulo,
        verificacionEnAula: _schema.sesionesVerificacionAula.enAula
    }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).leftJoin(_schema.planificacionesSesion, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planificacionesSesion.horarioId, _schema.sesionesClase.horarioId), (0, _drizzleorm.eq)(_schema.planificacionesSesion.fecha, _schema.sesionesClase.fecha))).leftJoin(_schema.sesionesVerificacionAula, (0, _drizzleorm.eq)(_schema.sesionesVerificacionAula.sesionClaseId, _schema.sesionesClase.id)).where((0, _drizzleorm.eq)(_schema.sesionesClase.fecha, fecha)).orderBy((0, _drizzleorm.asc)(_schema.sesionesClase.horaInicioPlan));
}

//# sourceMappingURL=planificaciones-del-dia.js.map