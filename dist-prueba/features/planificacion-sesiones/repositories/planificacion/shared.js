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
    get camposPlanificacion () {
        return camposPlanificacion;
    },
    get nombrePersona () {
        return nombrePersona;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const nombrePersona = (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`;
const camposPlanificacion = {
    id: _schema.planificacionesSesion.id,
    docenteId: _schema.planificacionesSesion.docenteId,
    docentePersonaId: _schema.docentes.personaId,
    docenteNombre: nombrePersona,
    cursoSeccionId: _schema.planificacionesSesion.cursoSeccionId,
    horarioId: _schema.planificacionesSesion.horarioId,
    sesionClaseId: _schema.planificacionesSesion.sesionClaseId,
    fecha: (0, _drizzleorm.sql)`${_schema.planificacionesSesion.fecha}::text`,
    numero: _schema.planificacionesSesion.numero,
    unidad: _schema.planificacionesSesion.unidad,
    titulo: _schema.planificacionesSesion.titulo,
    proposito: _schema.planificacionesSesion.proposito,
    evidencia: _schema.planificacionesSesion.evidencia,
    criterios: _schema.planificacionesSesion.criterios,
    criteriosDescripcion: _schema.planificacionesSesion.criteriosDescripcion,
    finalidad: _schema.planificacionesSesion.finalidad,
    instrumentoCodigo: _schema.planificacionesSesion.instrumentoCodigo,
    competenciasTransversales: _schema.planificacionesSesion.competenciasTransversales,
    enfoques: _schema.planificacionesSesion.enfoques,
    materiales: _schema.planificacionesSesion.materiales,
    referencias: _schema.planificacionesSesion.referencias,
    producto: _schema.planificacionesSesion.producto,
    coordinador: _schema.planificacionesSesion.coordinador,
    acuerdos: _schema.planificacionesSesion.acuerdos,
    mapaVisual: _schema.planificacionesSesion.mapaVisual,
    mapaVisualTitulo: _schema.planificacionesSesion.mapaVisualTitulo,
    autoguardado: _schema.planificacionesSesion.autoguardado,
    seccionesAdicionales: _schema.planificacionesSesion.seccionesAdicionales,
    estado: _schema.planificacionesSesion.estado,
    copiadaDeId: _schema.planificacionesSesion.copiadaDeId,
    actualizadoEn: (0, _drizzleorm.sql)`${_schema.planificacionesSesion.actualizadoEn}::text`
};

//# sourceMappingURL=shared.js.map