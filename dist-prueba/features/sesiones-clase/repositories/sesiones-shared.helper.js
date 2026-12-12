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
    get consultaBaseSesiones () {
        return consultaBaseSesiones;
    },
    get docenteTitular () {
        return docenteTitular;
    },
    get duracionPlanificadaSql () {
        return duracionPlanificadaSql;
    },
    get hhmmSql () {
        return hhmmSql;
    },
    get mapearSesionDto () {
        return mapearSesionDto;
    },
    get nombreSql () {
        return nombreSql;
    },
    get ordenDelDia () {
        return ordenDelDia;
    },
    get personaDocente () {
        return personaDocente;
    },
    get personaTitular () {
        return personaTitular;
    },
    get sinFirmaDeSalida () {
        return sinFirmaDeSalida;
    }
});
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const _schema = require("../../../core/database/schema");
const personaDocente = (0, _pgcore.alias)(_schema.personas, "persona_docente");
const docenteTitular = (0, _pgcore.alias)(_schema.docentes, "docente_titular");
const personaTitular = (0, _pgcore.alias)(_schema.personas, "persona_titular");
const nombreSql = (p)=>(0, _drizzleorm.sql)`TRIM(${p.apellidoPaterno} || ' ' || COALESCE(${p.apellidoMaterno}, '') || ', ' || ${p.nombres})`;
const hhmmSql = (columna)=>(0, _drizzleorm.sql)`to_char(${columna}, 'HH24:MI')`;
const duracionPlanificadaSql = (0, _drizzleorm.sql)`GREATEST(0, (EXTRACT(epoch FROM (
  COALESCE(${_schema.sesionesClase.horaFinPlan},
    (SELECT h.hora_fin FROM horarios h WHERE h.id = ${_schema.sesionesClase.horarioId}))
  - COALESCE(${_schema.sesionesClase.horaInicioPlan},
    (SELECT h.hora_inicio FROM horarios h WHERE h.id = ${_schema.sesionesClase.horarioId}))
)) / 60)::int)`;
const sinFirmaDeSalida = (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.estado, "parcial"), (0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.sesionesClase.salidaAutomatica, true), (0, _drizzleorm.isNull)(_schema.sesionesClase.horaFinReal)));
function ordenDelDia() {
    return [
        (0, _drizzleorm.asc)(_schema.sesionesClase.fecha),
        (0, _drizzleorm.asc)((0, _drizzleorm.sql)`COALESCE(${_schema.sesionesClase.horaInicioPlan}, ${_schema.horarios.horaInicio})`),
        (0, _drizzleorm.asc)(_schema.grados.numero),
        (0, _drizzleorm.asc)(_schema.secciones.nombre)
    ];
}
function consultaBaseSesiones(db) {
    return db.select({
        id: _schema.sesionesClase.id,
        fecha: _schema.sesionesClase.fecha,
        horaInicio: hhmmSql((0, _drizzleorm.sql)`COALESCE(${_schema.sesionesClase.horaInicioPlan}, ${_schema.horarios.horaInicio})`),
        horaFin: hhmmSql((0, _drizzleorm.sql)`COALESCE(${_schema.sesionesClase.horaFinPlan}, ${_schema.horarios.horaFin})`),
        cursoNombre: _schema.cursos.nombre,
        seccionNombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
        docenteId: _schema.sesionesClase.docenteId,
        docenteNombre: nombreSql(personaDocente),
        docenteTitularNombre: (0, _drizzleorm.sql)`CASE WHEN ${personaTitular.id} IS NULL THEN NULL ELSE ${nombreSql(personaTitular)} END`,
        estado: _schema.sesionesClase.estado,
        tema: _schema.sesionesClase.tema,
        horaIngreso: hhmmSql(_schema.sesionesClase.horaInicioReal),
        horaSalida: hhmmSql(_schema.sesionesClase.horaFinReal),
        minutosRetraso: _schema.sesionesClase.minutosRetraso,
        minutosPerdidos: _schema.sesionesClase.minutosPerdidos,
        salidaAutomatica: _schema.sesionesClase.salidaAutomatica,
        observaciones: _schema.sesionesClase.observaciones,
        justificacionEstado: _schema.sesionesClase.justificacionEstado,
        justificacionMotivo: _schema.sesionesClase.justificacion,
        justificacionMotivoCodigo: _schema.sesionesClase.justificacionMotivoCodigo,
        justificacionDocumentoUrl: _schema.sesionesClase.justificacionDocumentoUrl,
        justificacionArchivoUrl: _schema.sesionesClase.justificacionArchivoUrl,
        justificacionComentario: _schema.sesionesClase.justificacionComentario,
        justificacionSolicitadaEn: _schema.sesionesClase.justificacionSolicitadaEn,
        justificacionRevisadaEn: _schema.sesionesClase.justificacionRevisadaEn,
        planificacionId: _schema.planificacionesSesion.id,
        planificacionEstado: _schema.planificacionesSesion.estado
    }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(personaDocente, (0, _drizzleorm.eq)(personaDocente.id, _schema.docentes.personaId)).leftJoin(docenteTitular, (0, _drizzleorm.eq)(docenteTitular.id, _schema.sesionesClase.docenteTitularId)).leftJoin(personaTitular, (0, _drizzleorm.eq)(personaTitular.id, docenteTitular.personaId)).leftJoin(_schema.planificacionesSesion, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planificacionesSesion.horarioId, _schema.sesionesClase.horarioId), (0, _drizzleorm.eq)(_schema.planificacionesSesion.fecha, _schema.sesionesClase.fecha)));
}
function mapearSesionDto(fila) {
    return {
        id: fila.id,
        fecha: fila.fecha,
        horaInicio: fila.horaInicio ?? "",
        horaFin: fila.horaFin ?? "",
        cursoNombre: fila.cursoNombre,
        seccionNombre: fila.seccionNombre,
        docenteId: fila.docenteId,
        docenteNombre: fila.docenteNombre,
        docenteTitularNombre: fila.docenteTitularNombre,
        estado: fila.estado,
        tema: fila.tema,
        horaIngreso: fila.horaIngreso,
        horaSalida: fila.horaSalida,
        minutosRetraso: fila.minutosRetraso,
        minutosPerdidos: fila.minutosPerdidos,
        salidaAutomatica: fila.salidaAutomatica,
        observaciones: fila.observaciones,
        justificacion: fila.justificacionEstado ? {
            estado: fila.justificacionEstado,
            motivo: fila.justificacionMotivo ?? "",
            motivoCodigo: fila.justificacionMotivoCodigo,
            documentoUrl: fila.justificacionDocumentoUrl,
            archivoUrl: fila.justificacionArchivoUrl,
            comentario: fila.justificacionComentario,
            solicitadaEn: fila.justificacionSolicitadaEn,
            revisadaEn: fila.justificacionRevisadaEn
        } : null,
        planificacion: fila.planificacionId ? {
            id: fila.planificacionId,
            estado: fila.planificacionEstado ?? "borrador"
        } : null
    };
}

//# sourceMappingURL=sesiones-shared.helper.js.map