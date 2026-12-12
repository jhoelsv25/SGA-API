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
    get consolidadoCerradoBloqueante () {
        return consolidadoCerradoBloqueante;
    },
    get crearSolicitudRevision () {
        return crearSolicitudRevision;
    },
    get obtenerDetalleSesiones () {
        return obtenerDetalleSesiones;
    },
    get obtenerDocenteDePersona () {
        return obtenerDocenteDePersona;
    },
    get obtenerSolicitudPendiente () {
        return obtenerSolicitudPendiente;
    },
    get obtenerSolicitudPorId () {
        return obtenerSolicitudPorId;
    },
    get resolverSolicitud () {
        return resolverSolicitud;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
async function obtenerDetalleSesiones(deps, docenteId, fechaInicio, fechaFin) {
    const sesiones = await deps.db.select({
        sesionId: _schema.sesionesClase.id,
        fecha: (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha}::text`,
        cursoNombre: _schema.cursos.nombre,
        seccionNombre: _schema.secciones.nombre,
        gradoNombre: _schema.grados.nombre,
        tema: _schema.sesionesClase.tema,
        horaIngresoProgramada: (0, _drizzleorm.sql)`coalesce(${_schema.sesionesClase.horaInicioPlan}::text, ${_schema.horarios.horaInicio}::text)`,
        horaSalidaProgramada: (0, _drizzleorm.sql)`coalesce(${_schema.sesionesClase.horaFinPlan}::text, ${_schema.horarios.horaFin}::text)`,
        horaIngresoFirmada: (0, _drizzleorm.sql)`${_schema.sesionesClase.horaInicioReal}::text`,
        horaSalidaFirmada: (0, _drizzleorm.sql)`${_schema.sesionesClase.horaFinReal}::text`,
        minutosPerdidos: _schema.sesionesClase.minutosPerdidos,
        estado: _schema.sesionesClase.estado
    }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).leftJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).leftJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} >= ${fechaInicio}`, (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${fechaFin}`)).orderBy(_schema.sesionesClase.fecha, _schema.horarios.horaInicio);
    const resultado = [];
    for (const sesion of sesiones){
        const ausencias = await deps.db.select({
            ausenciaId: _schema.ausenciasSesion.id,
            tramoHorario: (0, _drizzleorm.sql)`concat(${_schema.ausenciasSesion.horaDesde}::text, ' - ', ${_schema.ausenciasSesion.horaHasta}::text)`,
            minutos: _schema.ausenciasSesion.minutos,
            motivo: _schema.ausenciasSesion.motivo,
            observacion: _schema.ausenciasSesion.observacion,
            descargo: _schema.ausenciasSesion.descargo,
            anulada: _schema.ausenciasSesion.anulada
        }).from(_schema.ausenciasSesion).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.ausenciasSesion.sesionClaseId, sesion.sesionId), (0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true)));
        const ausenciasConFotos = [];
        for (const a of ausencias){
            const evidencias = await deps.db.select({
                fotoUrl: _schema.evidenciasAusencia.archivoUrl
            }).from(_schema.evidenciasAusencia).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.evidenciasAusencia.ausenciaId, a.ausenciaId), (0, _drizzleorm.eq)(_schema.evidenciasAusencia.vigente, true)));
            ausenciasConFotos.push({
                ausenciaId: a.ausenciaId,
                tramoHorario: a.tramoHorario,
                minutos: a.minutos ?? 0,
                motivo: a.motivo,
                observacion: a.observacion,
                descargo: a.descargo,
                anulada: a.anulada,
                fotos: evidencias.map((e)=>e.fotoUrl)
            });
        }
        resultado.push({
            sesionId: sesion.sesionId,
            fecha: sesion.fecha,
            cursoNombre: sesion.cursoNombre || "Clase",
            seccionNombre: sesion.seccionNombre,
            gradoNombre: sesion.gradoNombre,
            tema: sesion.tema,
            horaIngresoProgramada: sesion.horaIngresoProgramada,
            horaSalidaProgramada: sesion.horaSalidaProgramada,
            horaIngresoFirmada: sesion.horaIngresoFirmada,
            horaSalidaFirmada: sesion.horaSalidaFirmada,
            minutosPerdidos: sesion.minutosPerdidos,
            estado: sesion.estado,
            ausencias: ausenciasConFotos
        });
    }
    return resultado;
}
async function crearSolicitudRevision(deps, datos) {
    const [creada] = await deps.db.insert(_schema.solicitudesRevisionConsolidado).values({
        consolidadoId: datos.consolidadoId,
        docenteId: datos.docenteId,
        estado: "solicitada",
        motivo: datos.motivo,
        adjuntoUrl: datos.adjuntoUrl || null
    }).returning();
    return {
        id: creada.id,
        consolidadoId: creada.consolidadoId,
        docenteId: creada.docenteId,
        estado: creada.estado,
        motivo: creada.motivo,
        adjuntoUrl: creada.adjuntoUrl,
        solicitadoEn: creada.solicitadoEn,
        resueltoPorNombre: null,
        resueltoEn: null,
        respuesta: null
    };
}
async function obtenerSolicitudPendiente(deps, consolidadoId) {
    const [fila] = await deps.db.select({
        id: _schema.solicitudesRevisionConsolidado.id,
        consolidadoId: _schema.solicitudesRevisionConsolidado.consolidadoId,
        docenteId: _schema.solicitudesRevisionConsolidado.docenteId,
        docenteNombre: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`,
        estado: (0, _drizzleorm.sql)`${_schema.solicitudesRevisionConsolidado.estado}`,
        motivo: _schema.solicitudesRevisionConsolidado.motivo,
        adjuntoUrl: _schema.solicitudesRevisionConsolidado.adjuntoUrl,
        solicitadoEn: (0, _drizzleorm.sql)`${_schema.solicitudesRevisionConsolidado.solicitadoEn}::text`,
        resueltoPorNombre: (0, _drizzleorm.sql)`concat_ws(' ', u_per.nombres, u_per.apellido_paterno)`,
        resueltoEn: (0, _drizzleorm.sql)`${_schema.solicitudesRevisionConsolidado.resueltoEn}::text`,
        respuesta: _schema.solicitudesRevisionConsolidado.respuesta
    }).from(_schema.solicitudesRevisionConsolidado).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.solicitudesRevisionConsolidado.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.solicitudesRevisionConsolidado.resueltoPorId)).leftJoin((0, _drizzleorm.sql)`personas u_per`, (0, _drizzleorm.sql)`u_per.id = ${_schema.usuarios.personaId}`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.consolidadoId, consolidadoId), (0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.estado, "solicitada"))).limit(1);
    return fila ?? null;
}
async function obtenerSolicitudPorId(deps, solicitudId) {
    const [fila] = await deps.db.select({
        id: _schema.solicitudesRevisionConsolidado.id,
        consolidadoId: _schema.solicitudesRevisionConsolidado.consolidadoId,
        docenteId: _schema.solicitudesRevisionConsolidado.docenteId,
        docenteUsuarioId: _schema.usuarios.id,
        docentePersonaId: _schema.personas.id,
        docenteNombre: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`,
        estado: (0, _drizzleorm.sql)`${_schema.solicitudesRevisionConsolidado.estado}`,
        motivo: _schema.solicitudesRevisionConsolidado.motivo,
        adjuntoUrl: _schema.solicitudesRevisionConsolidado.adjuntoUrl,
        solicitadoEn: (0, _drizzleorm.sql)`${_schema.solicitudesRevisionConsolidado.solicitadoEn}::text`,
        resueltoPorNombre: (0, _drizzleorm.sql)`concat_ws(' ', u_per.nombres, u_per.apellido_paterno)`,
        resueltoEn: (0, _drizzleorm.sql)`${_schema.solicitudesRevisionConsolidado.resueltoEn}::text`,
        respuesta: _schema.solicitudesRevisionConsolidado.respuesta
    }).from(_schema.solicitudesRevisionConsolidado).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.solicitudesRevisionConsolidado.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).leftJoin((0, _drizzleorm.sql)`usuarios u_res`, (0, _drizzleorm.sql)`u_res.id = ${_schema.solicitudesRevisionConsolidado.resueltoPorId}`).leftJoin((0, _drizzleorm.sql)`personas u_per`, (0, _drizzleorm.sql)`u_per.id = u_res.persona_id`).where((0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.id, solicitudId)).limit(1);
    return fila ?? null;
}
async function resolverSolicitud(deps, solicitudId, accion, respuesta, resueltoPorId) {
    return await deps.db.transaction(async (tx)=>{
        const nuevoEstado = accion === "aceptar" ? "aceptada" : "rechazada";
        const [solicitud] = await tx.update(_schema.solicitudesRevisionConsolidado).set({
            estado: nuevoEstado,
            respuesta,
            resueltoPorId,
            resueltoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.id, solicitudId)).returning();
        if (accion === "aceptar") {
            await tx.update(_schema.consolidadosDocente).set({
                estado: "reabierto"
            }).where((0, _drizzleorm.eq)(_schema.consolidadosDocente.id, solicitud.consolidadoId));
        }
        return solicitud;
    });
}
async function obtenerDocenteDePersona(deps, personaId) {
    const [docente] = await deps.db.select({
        id: _schema.docentes.id,
        personaId: _schema.docentes.personaId
    }).from(_schema.docentes).where((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId)).limit(1);
    return docente ?? null;
}
async function consolidadoCerradoBloqueante(deps, docenteId, fecha) {
    const [periodo] = await deps.db.select({
        id: _schema.periodosAcademicos.id
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaInicio} <= ${fecha}`, (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaFin} >= ${fecha}`)).limit(1);
    if (!periodo) return false;
    const [consolidado] = await deps.db.select({
        id: _schema.consolidadosDocente.id
    }).from(_schema.consolidadosDocente).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.consolidadosDocente.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.periodoId, periodo.id), (0, _drizzleorm.eq)(_schema.consolidadosDocente.vigente, true), (0, _drizzleorm.eq)(_schema.consolidadosDocente.estado, "cerrado"))).limit(1);
    return Boolean(consolidado);
}

//# sourceMappingURL=obtener-detalle-sesiones.js.map