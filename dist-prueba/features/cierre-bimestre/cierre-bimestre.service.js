"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CierreBimestreService", {
    enumerable: true,
    get: function() {
        return CierreBimestreService;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../core/database");
const _schema = require("../../core/database/schema");
const _cierrebimestresql = require("./cierre-bimestre.sql");
const _constants = require("./constants");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
const porFechas = (desde, hasta)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaInicio} <= ${hasta} AND ${_schema.periodosAcademicos.fechaFin} >= ${desde}`;
/** Las marcas de tiempo se guardan en UTC. */ const diaEnLima = (columna)=>(0, _drizzleorm.sql)`(${columna} AT TIME ZONE 'UTC' AT TIME ZONE 'America/Lima')::date`;
/** Cómo llegar desde cada dato hasta su bimestre. */ const DESDE_LA_ENTIDAD = {
    periodo: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} WHERE ${_schema.periodosAcademicos.id} = ${id}`,
    marcacion: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.marcaciones} ON ${porFechas((0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora}::date`, (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora}::date`)} WHERE ${_schema.marcaciones.id} = ${id}`,
    asistencia: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.asistenciasEstudiante} ON ${porFechas((0, _drizzleorm.sql)`${_schema.asistenciasEstudiante.fecha}`, (0, _drizzleorm.sql)`${_schema.asistenciasEstudiante.fecha}`)} WHERE ${_schema.asistenciasEstudiante.id} = ${id}`,
    novedad: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.asistenciaNovedades} ON ${porFechas((0, _drizzleorm.sql)`${_schema.asistenciaNovedades.fechaDesde}`, (0, _drizzleorm.sql)`${_schema.asistenciaNovedades.fechaHasta}`)} WHERE ${_schema.asistenciaNovedades.id} = ${id}`,
    incidencia: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.incidenciasConducta} ON ${porFechas((0, _drizzleorm.sql)`${_schema.incidenciasConducta.fecha}`, (0, _drizzleorm.sql)`${_schema.incidenciasConducta.fecha}`)} WHERE ${_schema.incidenciasConducta.id} = ${id}`,
    evento: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.calendarioEventos} ON ${porFechas((0, _drizzleorm.sql)`${_schema.calendarioEventos.fechaInicio}`, (0, _drizzleorm.sql)`${_schema.calendarioEventos.fechaFin}`)} WHERE ${_schema.calendarioEventos.id} = ${id}`,
    planificacion: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.planificacionesSesion} ON ${porFechas((0, _drizzleorm.sql)`${_schema.planificacionesSesion.fecha}`, (0, _drizzleorm.sql)`${_schema.planificacionesSesion.fecha}`)} WHERE ${_schema.planificacionesSesion.id} = ${id}`,
    sesion: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.sesionesClase} ON ${porFechas((0, _drizzleorm.sql)`${_schema.sesionesClase.fecha}`, (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha}`)} WHERE ${_schema.sesionesClase.id} = ${id}`,
    unidad: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.unidadesAprendizaje}
    ON ${_schema.unidadesAprendizaje.periodoId} = ${_schema.periodosAcademicos.id} WHERE ${_schema.unidadesAprendizaje.id} = ${id}`,
    material: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos}
    JOIN ${_schema.unidadesAprendizaje} ON ${_schema.unidadesAprendizaje.periodoId} = ${_schema.periodosAcademicos.id}
    JOIN ${_schema.materiales} ON ${_schema.materiales.unidadId} = ${_schema.unidadesAprendizaje.id}
    WHERE ${_schema.materiales.id} = ${id}`,
    cambioFecha: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos}
    JOIN ${_schema.unidadesAprendizaje} ON ${_schema.unidadesAprendizaje.periodoId} = ${_schema.periodosAcademicos.id}
    JOIN ${_schema.materiales} ON ${_schema.materiales.unidadId} = ${_schema.unidadesAprendizaje.id}
    JOIN ${_schema.materialCambiosFecha} ON ${_schema.materialCambiosFecha.materialId} = ${_schema.materiales.id}
    WHERE ${_schema.materialCambiosFecha.id} = ${id}`,
    tarea: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.tareas}
    ON ${_schema.tareas.periodoId} = ${_schema.periodosAcademicos.id} WHERE ${_schema.tareas.id} = ${id}`,
    entrega: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos}
    JOIN ${_schema.tareas} ON ${_schema.tareas.periodoId} = ${_schema.periodosAcademicos.id}
    JOIN ${_schema.entregasTarea} ON ${_schema.entregasTarea.tareaId} = ${_schema.tareas.id}
    WHERE ${_schema.entregasTarea.id} = ${id}`,
    publicacionMuro: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.publicacionesAula} ON ${porFechas(diaEnLima(_schema.publicacionesAula.creadoEn), diaEnLima(_schema.publicacionesAula.creadoEn))} WHERE ${_schema.publicacionesAula.id} = ${id}`,
    comentarioMuro: (id)=>(0, _drizzleorm.sql)`${_schema.periodosAcademicos} JOIN ${_schema.comentariosPublicacion} ON ${porFechas(diaEnLima(_schema.comentariosPublicacion.creadoEn), diaEnLima(_schema.comentariosPublicacion.creadoEn))} WHERE ${_schema.comentariosPublicacion.id} = ${id}`
};
let CierreBimestreService = class CierreBimestreService {
    /** Algún bimestre bloqueado toca el rango de fechas. */ async bloqueadoEntre(desde, hasta = desde) {
        return this.existe((0, _drizzleorm.sql)`${_schema.periodosAcademicos} WHERE ${porFechas((0, _drizzleorm.sql)`${desde}::date`, (0, _drizzleorm.sql)`${hasta}::date`)}`);
    }
    async bloqueadoPara(entidad, id) {
        return this.existe(DESDE_LA_ENTIDAD[entidad](id));
    }
    async exigirAbiertoEntre(desde, hasta) {
        if (await this.bloqueadoEntre(desde, hasta)) this.rechazar();
    }
    async exigirAbiertoPara(entidad, id) {
        if (await this.bloqueadoPara(entidad, id)) this.rechazar();
    }
    rechazar() {
        throw new _common.ForbiddenException(_constants.MENSAJES_CIERRE.BIMESTRE_CERRADO);
    }
    async existe(origen) {
        const resultado = await this.db.execute((0, _drizzleorm.sql)`
      SELECT 1 FROM ${_schema.periodosAcademicos}
      WHERE ${_cierrebimestresql.bimestreBloqueadoSql}
        AND ${_schema.periodosAcademicos.id} IN (SELECT ${_schema.periodosAcademicos.id} FROM ${origen})
      LIMIT 1`);
        return resultado.rows.length > 0;
    }
    constructor(db){
        this.db = db;
    }
};
CierreBimestreService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CierreBimestreService);

//# sourceMappingURL=cierre-bimestre.service.js.map