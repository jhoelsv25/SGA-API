import { ForbiddenException, Inject, Injectable } from "@nestjs/common";
import { sql, type AnyColumn, type SQL } from "drizzle-orm";
import { Database, DRIZZLE } from "../../core/database";
import {
  asistenciaNovedades,
  asistenciasEstudiante,
  calendarioEventos,
  comentariosPublicacion,
  publicacionesAula,
  entregasTarea,
  incidenciasConducta,
  marcaciones,
  materialCambiosFecha,
  materiales,
  periodosAcademicos,
  planificacionesSesion,
  sesionesClase,
  tareas,
  unidadesAprendizaje,
} from "../../core/database/schema";
import { bimestreBloqueadoSql } from "./cierre-bimestre.sql";
import { MENSAJES_CIERRE } from "./constants";

const porFechas = (desde: SQL, hasta: SQL) =>
  sql`${periodosAcademicos.fechaInicio} <= ${hasta} AND ${periodosAcademicos.fechaFin} >= ${desde}`;

/** Las marcas de tiempo se guardan en UTC. */
const diaEnLima = (columna: AnyColumn) =>
  sql`(${columna} AT TIME ZONE 'UTC' AT TIME ZONE 'America/Lima')::date`;

/** Cómo llegar desde cada dato hasta su bimestre. */
const DESDE_LA_ENTIDAD = {
  periodo: (id: string) => sql`${periodosAcademicos} WHERE ${periodosAcademicos.id} = ${id}`,
  marcacion: (id: string) =>
    sql`${periodosAcademicos} JOIN ${marcaciones} ON ${porFechas(
      sql`${marcaciones.fechaHora}::date`,
      sql`${marcaciones.fechaHora}::date`,
    )} WHERE ${marcaciones.id} = ${id}`,
  asistencia: (id: string) =>
    sql`${periodosAcademicos} JOIN ${asistenciasEstudiante} ON ${porFechas(
      sql`${asistenciasEstudiante.fecha}`,
      sql`${asistenciasEstudiante.fecha}`,
    )} WHERE ${asistenciasEstudiante.id} = ${id}`,
  novedad: (id: string) =>
    sql`${periodosAcademicos} JOIN ${asistenciaNovedades} ON ${porFechas(
      sql`${asistenciaNovedades.fechaDesde}`,
      sql`${asistenciaNovedades.fechaHasta}`,
    )} WHERE ${asistenciaNovedades.id} = ${id}`,
  incidencia: (id: string) =>
    sql`${periodosAcademicos} JOIN ${incidenciasConducta} ON ${porFechas(
      sql`${incidenciasConducta.fecha}`,
      sql`${incidenciasConducta.fecha}`,
    )} WHERE ${incidenciasConducta.id} = ${id}`,
  evento: (id: string) =>
    sql`${periodosAcademicos} JOIN ${calendarioEventos} ON ${porFechas(
      sql`${calendarioEventos.fechaInicio}`,
      sql`${calendarioEventos.fechaFin}`,
    )} WHERE ${calendarioEventos.id} = ${id}`,
  planificacion: (id: string) =>
    sql`${periodosAcademicos} JOIN ${planificacionesSesion} ON ${porFechas(
      sql`${planificacionesSesion.fecha}`,
      sql`${planificacionesSesion.fecha}`,
    )} WHERE ${planificacionesSesion.id} = ${id}`,
  sesion: (id: string) =>
    sql`${periodosAcademicos} JOIN ${sesionesClase} ON ${porFechas(
      sql`${sesionesClase.fecha}`,
      sql`${sesionesClase.fecha}`,
    )} WHERE ${sesionesClase.id} = ${id}`,
  unidad: (id: string) => sql`${periodosAcademicos} JOIN ${unidadesAprendizaje}
    ON ${unidadesAprendizaje.periodoId} = ${periodosAcademicos.id} WHERE ${unidadesAprendizaje.id} = ${id}`,
  material: (id: string) => sql`${periodosAcademicos}
    JOIN ${unidadesAprendizaje} ON ${unidadesAprendizaje.periodoId} = ${periodosAcademicos.id}
    JOIN ${materiales} ON ${materiales.unidadId} = ${unidadesAprendizaje.id}
    WHERE ${materiales.id} = ${id}`,
  cambioFecha: (id: string) => sql`${periodosAcademicos}
    JOIN ${unidadesAprendizaje} ON ${unidadesAprendizaje.periodoId} = ${periodosAcademicos.id}
    JOIN ${materiales} ON ${materiales.unidadId} = ${unidadesAprendizaje.id}
    JOIN ${materialCambiosFecha} ON ${materialCambiosFecha.materialId} = ${materiales.id}
    WHERE ${materialCambiosFecha.id} = ${id}`,
  tarea: (id: string) => sql`${periodosAcademicos} JOIN ${tareas}
    ON ${tareas.periodoId} = ${periodosAcademicos.id} WHERE ${tareas.id} = ${id}`,
  entrega: (id: string) => sql`${periodosAcademicos}
    JOIN ${tareas} ON ${tareas.periodoId} = ${periodosAcademicos.id}
    JOIN ${entregasTarea} ON ${entregasTarea.tareaId} = ${tareas.id}
    WHERE ${entregasTarea.id} = ${id}`,
  publicacionMuro: (id: string) =>
    sql`${periodosAcademicos} JOIN ${publicacionesAula} ON ${porFechas(
      diaEnLima(publicacionesAula.creadoEn),
      diaEnLima(publicacionesAula.creadoEn),
    )} WHERE ${publicacionesAula.id} = ${id}`,
  comentarioMuro: (id: string) =>
    sql`${periodosAcademicos} JOIN ${comentariosPublicacion} ON ${porFechas(
      diaEnLima(comentariosPublicacion.creadoEn),
      diaEnLima(comentariosPublicacion.creadoEn),
    )} WHERE ${comentariosPublicacion.id} = ${id}`,
} satisfies Record<string, (id: string) => SQL>;

export type EntidadConBimestre = keyof typeof DESDE_LA_ENTIDAD;

/** Con el bimestre cerrado no se modifica nada sin la autorización vigente del Director. */
@Injectable()
export class CierreBimestreService {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  /** Algún bimestre bloqueado toca el rango de fechas. */
  async bloqueadoEntre(desde: string, hasta: string = desde): Promise<boolean> {
    return this.existe(
      sql`${periodosAcademicos} WHERE ${porFechas(sql`${desde}::date`, sql`${hasta}::date`)}`,
    );
  }

  async bloqueadoPara(entidad: EntidadConBimestre, id: string): Promise<boolean> {
    return this.existe(DESDE_LA_ENTIDAD[entidad](id));
  }

  async exigirAbiertoEntre(desde: string, hasta?: string): Promise<void> {
    if (await this.bloqueadoEntre(desde, hasta)) this.rechazar();
  }

  async exigirAbiertoPara(entidad: EntidadConBimestre, id: string): Promise<void> {
    if (await this.bloqueadoPara(entidad, id)) this.rechazar();
  }

  private rechazar(): never {
    throw new ForbiddenException(MENSAJES_CIERRE.BIMESTRE_CERRADO);
  }

  private async existe(origen: SQL): Promise<boolean> {
    const resultado = await this.db.execute(sql`
      SELECT 1 FROM ${periodosAcademicos}
      WHERE ${bimestreBloqueadoSql}
        AND ${periodosAcademicos.id} IN (SELECT ${periodosAcademicos.id} FROM ${origen})
      LIMIT 1`);
    return resultado.rows.length > 0;
  }
}
