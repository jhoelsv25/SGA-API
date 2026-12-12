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
    get camposObservacion () {
        return camposObservacion;
    },
    get consultaBaseObservaciones () {
        return consultaBaseObservaciones;
    },
    get nombreSql () {
        return nombreSql;
    },
    get personaDocente () {
        return personaDocente;
    },
    get personaObservador () {
        return personaObservador;
    },
    get textoNuloSql () {
        return textoNuloSql;
    },
    get textoSql () {
        return textoSql;
    }
});
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const _schema = require("../../../core/database/schema");
const _cierrebimestresql = require("../../cierre-bimestre/cierre-bimestre.sql");
const personaDocente = (0, _pgcore.alias)(_schema.personas, "persona_docente");
const personaObservador = (0, _pgcore.alias)(_schema.personas, "persona_observador");
const nombreSql = (p)=>(0, _drizzleorm.sql)`concat_ws(' ', ${p.nombres}, ${p.apellidoPaterno}, ${p.apellidoMaterno})`;
const textoSql = (columna)=>(0, _drizzleorm.sql)`${columna}::text`;
const textoNuloSql = (columna)=>(0, _drizzleorm.sql)`${columna}::text`;
const camposObservacion = {
    id: _schema.observacionesAula.id,
    docenteId: _schema.observacionesAula.docenteId,
    docentePersonaId: _schema.docentes.personaId,
    docenteNombre: nombreSql(personaDocente),
    docenteApellido: personaDocente.apellidoPaterno,
    docenteDocumento: personaDocente.numeroDocumento,
    cursoSeccionId: _schema.observacionesAula.cursoSeccionId,
    cursoNombre: _schema.cursos.nombre,
    seccionNombre: _schema.secciones.nombre,
    gradoNombre: _schema.grados.nombre,
    horarioId: _schema.observacionesAula.horarioId,
    sesionClaseId: _schema.observacionesAula.sesionClaseId,
    periodoId: _schema.observacionesAula.periodoId,
    periodoNombre: _schema.periodosAcademicos.nombre,
    periodoEstado: _cierrebimestresql.estadoParaModificarSql,
    observadorUsuarioId: _schema.observacionesAula.observadorUsuarioId,
    observadorPersonaId: _schema.usuarios.personaId,
    observadorNombre: nombreSql(personaObservador),
    instrumentoId: _schema.observacionesAula.instrumentoId,
    observacionAnteriorId: _schema.observacionesAula.observacionAnteriorId,
    fecha: textoSql(_schema.observacionesAula.fecha),
    horaInicioProgramada: textoSql(_schema.observacionesAula.horaInicioProgramada),
    horaFinProgramada: textoSql(_schema.observacionesAula.horaFinProgramada),
    estado: (0, _drizzleorm.sql)`${_schema.observacionesAula.estado}`,
    avisadoEn: textoNuloSql(_schema.observacionesAula.avisadoEn),
    horaInicioReal: textoNuloSql(_schema.observacionesAula.horaInicioReal),
    horaFinReal: textoNuloSql(_schema.observacionesAula.horaFinReal),
    minutosTotales: _schema.observacionesAula.minutosTotales,
    estudiantesPresentes: _schema.observacionesAula.estudiantesPresentes,
    retroFecha: textoNuloSql(_schema.observacionesAula.retroFecha),
    retroHoraInicio: textoNuloSql(_schema.observacionesAula.retroHoraInicio),
    retroHoraFin: textoNuloSql(_schema.observacionesAula.retroHoraFin),
    retroResumen: _schema.observacionesAula.retroResumen,
    retroalimentadaEn: textoNuloSql(_schema.observacionesAula.retroalimentadaEn),
    enteradoEn: textoNuloSql(_schema.observacionesAula.enteradoEn),
    motivoCancelacion: _schema.observacionesAula.motivoCancelacion,
    creadoEn: textoSql(_schema.observacionesAula.creadoEn)
};
function consultaBaseObservaciones(db) {
    return db.select(camposObservacion).from(_schema.observacionesAula).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.observacionesAula.docenteId)).innerJoin(personaDocente, (0, _drizzleorm.eq)(personaDocente.id, _schema.docentes.personaId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.observacionesAula.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.observacionesAula.periodoId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.observacionesAula.observadorUsuarioId)).innerJoin(personaObservador, (0, _drizzleorm.eq)(personaObservador.id, _schema.usuarios.personaId));
}

//# sourceMappingURL=observaciones-shared.helper.js.map