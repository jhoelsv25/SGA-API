"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "inicializarSubServiciosAula", {
    enumerable: true,
    get: function() {
        return inicializarSubServiciosAula;
    }
});
const _aulaactividadservice = require("./aula-actividad.service");
const _aulacalificacionesservice = require("./aula-calificaciones.service");
const _aulacontextohelper = require("./aula-contexto.helper");
const _aulaentregasservice = require("./aula-entregas.service");
const _aulainteraccionservice = require("./aula-interaccion.service");
const _aulamaterialesservice = require("./aula-materiales.service");
const _aularecordatoriosservice = require("./aula-recordatorios.service");
const _aulasolicitudesservice = require("./aula-solicitudes.service");
const _aulatareasservice = require("./aula-tareas.service");
const _aulaunidadesservice = require("./aula-unidades.service");
function inicializarSubServiciosAula(repository, aniosService, anioLectivoCls, notificaciones, auditService, inyectados = {}) {
    const ctx = new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    return {
        unidadesSvc: inyectados.unidadesSvc ?? new _aulaunidadesservice.AulaUnidadesService(repository, aniosService, anioLectivoCls, auditService, ctx),
        materialesSvc: inyectados.materialesSvc ?? new _aulamaterialesservice.AulaMaterialesService(repository, aniosService, anioLectivoCls, notificaciones, auditService, ctx),
        solicitudesSvc: inyectados.solicitudesSvc ?? new _aulasolicitudesservice.AulaSolicitudesService(repository, aniosService, anioLectivoCls, notificaciones, auditService, ctx),
        tareasSvc: inyectados.tareasSvc ?? new _aulatareasservice.AulaTareasService(repository, aniosService, anioLectivoCls, notificaciones, auditService, ctx),
        entregasSvc: inyectados.entregasSvc ?? new _aulaentregasservice.AulaEntregasService(repository, aniosService, anioLectivoCls, notificaciones, auditService, ctx),
        calificacionesSvc: inyectados.calificacionesSvc ?? new _aulacalificacionesservice.AulaCalificacionesService(repository, aniosService, anioLectivoCls, auditService, ctx),
        recordatoriosSvc: inyectados.recordatoriosSvc ?? new _aularecordatoriosservice.AulaRecordatoriosService(repository, notificaciones),
        interaccionSvc: inyectados.interaccionSvc ?? new _aulainteraccionservice.AulaInteraccionService(repository, aniosService, anioLectivoCls, notificaciones, auditService, ctx),
        actividadSvc: inyectados.actividadSvc ?? new _aulaactividadservice.AulaActividadService(repository, aniosService, anioLectivoCls, auditService, ctx)
    };
}

//# sourceMappingURL=aula-servicios.factory.js.map