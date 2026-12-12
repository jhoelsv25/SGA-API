import { sesionComputable } from "@/features/calendario/utils/sesiones-computables";
import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, gte, inArray, isNotNull, isNull, lte, ne, sql } from "drizzle-orm";
import { feriadosVigentesEnRango } from "../../feriados/feriados.sql";
import { alias } from "drizzle-orm/pg-core";
import { Database, DRIZZLE } from "../../../core/database";
import {
  alertasSesionEnviadas,
  aniosAcademicos,
  calendarioEventos,
  docentes,
  justificacionesSesionHistorial,
  personas,
  sesionesClase,
  usuarios,
} from "../../../core/database/schema";
import type { EstadoJustificacion } from "../constants";
import type {
  FiltrosHistorialJustificacionesDto,
  ResolucionJustificacionDto,
  SesionResponseDto,
} from "../dto";
import type { DatosSolicitudJustificacion, MinutosPerdidosDocente } from "../interfaces";
import {
  consultaBaseSesiones,
  mapearSesionDto,
  nombreSql,
  personaDocente,
} from "./sesiones-shared.helper";

const personaResolutor = alias(personas, "persona_resolutor");

/**
 * Repositorio especializado en justificaciones, días sin clases,
 * topes de permiso personal, alertas enviadas y minutos perdidos.
 */
@Injectable()
export class SesionesJustificacionesRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async solicitarJustificacion(id: string, datos: DatosSolicitudJustificacion): Promise<void> {
    await this.db
      .update(sesionesClase)
      .set({
        justificacionEstado: "solicitada",
        justificacion: datos.motivo,
        justificacionMotivoCodigo: datos.motivoCodigo,
        justificacionDocumentoUrl: datos.documentoUrl,
        justificacionArchivoUrl: datos.archivoUrl,
        justificacionSolicitadaEn: sql`CURRENT_TIMESTAMP`,
        justificacionComentario: null,
        justificacionRevisadaEn: null,
        justificacionRevisadaPorId: null,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(sesionesClase.id, id));
  }

  /** Resuelve la solicitud y, en la misma transacción, la deja en el historial. */
  async resolverJustificacion(
    id: string,
    estado: Extract<EstadoJustificacion, "aprobada" | "rechazada">,
    usuarioId: string,
    comentario: string | null,
    rol: string | null,
  ): Promise<void> {
    await this.db.transaction(async (tx) => {
      const [sesion] = await tx
        .update(sesionesClase)
        .set({
          justificacionEstado: estado,
          justificacionComentario: comentario,
          justificacionRevisadaPorId: usuarioId,
          justificacionRevisadaEn: sql`CURRENT_TIMESTAMP`,
          // La justificación aprobada quita los minutos que se perdieron por no firmar.
          ...(estado === "aprobada" ? { estado: "justificada", minutosPerdidos: 0 } : {}),
          actualizadoEn: sql`CURRENT_TIMESTAMP`,
        })
        .where(and(eq(sesionesClase.id, id), eq(sesionesClase.justificacionEstado, "solicitada")))
        .returning({
          motivoCodigo: sesionesClase.justificacionMotivoCodigo,
          motivo: sesionesClase.justificacion,
          documentoUrl: sesionesClase.justificacionDocumentoUrl,
          archivoUrl: sesionesClase.justificacionArchivoUrl,
          solicitadaEn: sesionesClase.justificacionSolicitadaEn,
        });
      if (!sesion) return;
      await tx.insert(justificacionesSesionHistorial).values({
        ...sesion,
        sesionClaseId: id,
        estado,
        resueltaPorId: usuarioId,
        resueltaRol: rol,
        comentario,
      });
    });
  }

  /** Resoluciones de la más reciente a la más antigua, con fecha y hora de Lima. */
  async historialJustificaciones(
    filtros: FiltrosHistorialJustificacionesDto,
  ): Promise<ResolucionJustificacionDto[]> {
    const h = justificacionesSesionHistorial;
    // La columna guarda la hora de la sesión de la base; se convierte a la del colegio.
    const enLima = sql`((${h.resueltaEn} AT TIME ZONE current_setting('TimeZone')) AT TIME ZONE 'America/Lima')`;
    const filas = await this.db
      .select({
        id: h.id,
        sesionId: h.sesionClaseId,
        estado: h.estado,
        fechaResolucion: sql<string>`to_char(${enLima}, 'YYYY-MM-DD')`,
        horaResolucion: sql<string>`to_char(${enLima}, 'HH24:MI')`,
        resueltaPor: sql<
          string | null
        >`CASE WHEN ${personaResolutor.id} IS NULL THEN NULL ELSE ${nombreSql(personaResolutor)} END`,
        rol: h.resueltaRol,
        motivo: h.motivo,
        motivoCodigo: h.motivoCodigo,
        comentario: h.comentario,
        documentoUrl: h.documentoUrl,
        archivoUrl: h.archivoUrl,
      })
      .from(h)
      .innerJoin(sesionesClase, eq(sesionesClase.id, h.sesionClaseId))
      .leftJoin(usuarios, eq(usuarios.id, h.resueltaPorId))
      .leftJoin(personaResolutor, eq(personaResolutor.id, usuarios.personaId))
      .where(
        and(
          filtros.estado ? eq(h.estado, filtros.estado) : undefined,
          filtros.motivo ? eq(h.motivoCodigo, filtros.motivo) : undefined,
          filtros.docenteId ? eq(sesionesClase.docenteId, filtros.docenteId) : undefined,
          filtros.desde ? sql`${enLima}::date >= ${filtros.desde}::date` : undefined,
          filtros.hasta ? sql`${enLima}::date <= ${filtros.hasta}::date` : undefined,
        ),
      )
      .orderBy(desc(h.resueltaEn));
    if (filas.length === 0) return [];
    const sesiones = await consultaBaseSesiones(this.db).where(
      inArray(sesionesClase.id, [...new Set(filas.map((f) => f.sesionId))]),
    );
    const porId = new Map(sesiones.map((s) => [s.id, mapearSesionDto(s)]));
    return filas.flatMap((f) => {
      const sesion = porId.get(f.sesionId);
      if (!sesion) return [];
      return [
        {
          ...f,
          estado: f.estado as "aprobada" | "rechazada",
          docenteNombre: sesion.docenteNombre,
          fechaSesion: sesion.fecha,
          horaInicio: sesion.horaInicio,
          horaFin: sesion.horaFin,
          cursoNombre: sesion.cursoNombre,
          seccionNombre: sesion.seccionNombre,
        },
      ];
    });
  }

  async justificacionesPorEstado(estado: EstadoJustificacion): Promise<SesionResponseDto[]> {
    const filas = await consultaBaseSesiones(this.db)
      .where(
        and(
          estado === "solicitada" ? sesionComputable : undefined,
          eq(sesionesClase.justificacionEstado, estado),
          isNotNull(sesionesClase.justificacion),
        ),
      )
      .orderBy(desc(sesionesClase.justificacionSolicitadaEn));
    return filas.map(mapearSesionDto);
  }

  async minutosPerdidosPorDocente(desde: string, hasta: string): Promise<MinutosPerdidosDocente[]> {
    const filas = await this.db
      .select({
        docenteId: sesionesClase.docenteId,
        docenteNombre: nombreSql(personaDocente),
        minutos: sql<number>`COALESCE(SUM(${sesionesClase.minutosPerdidos}), 0)::int`,
      })
      .from(sesionesClase)
      .innerJoin(docentes, eq(docentes.id, sesionesClase.docenteId))
      .innerJoin(personaDocente, eq(personaDocente.id, docentes.personaId))
      .where(
        and(
          gte(sesionesClase.fecha, desde),
          lte(sesionesClase.fecha, hasta),
          ne(sesionesClase.estado, "justificada"),
          sesionComputable,
        ),
      )
      .groupBy(
        sesionesClase.docenteId,
        personaDocente.apellidoPaterno,
        personaDocente.apellidoMaterno,
        personaDocente.nombres,
      );
    return filas.map((f) => ({ ...f, minutos: Number(f.minutos) }));
  }

  async registrarAlertaEnviada(clave: string): Promise<boolean> {
    const filas = await this.db
      .insert(alertasSesionEnviadas)
      .values({ clave })
      .onConflictDoNothing()
      .returning({ clave: alertasSesionEnviadas.clave });
    return filas.length === 1;
  }

  async diasSinClases(desde: string, hasta: string): Promise<string[]> {
    const filas = await this.db
      .select({ dia: sql<string>`to_char(d.dia, 'YYYY-MM-DD')` })
      .from(calendarioEventos)
      .innerJoin(
        sql`LATERAL generate_series(
              GREATEST(${calendarioEventos.fechaInicio}, ${desde}::date),
              LEAST(${calendarioEventos.fechaFin}, ${hasta}::date),
              interval '1 day'
            ) AS d(dia)`,
        sql`true`,
      )
      .where(
        and(
          eq(calendarioEventos.suspendeClases, true),
          isNull(calendarioEventos.dadoDeBajaEn),
          lte(calendarioEventos.fechaInicio, hasta),
          gte(calendarioEventos.fechaFin, desde),
        ),
      );
    const nacionales = await feriadosVigentesEnRango(this.db, desde, hasta);
    return [...new Set([...filas.map((f) => f.dia), ...nacionales.map((f) => f.fecha)])];
  }

  async diasPermisoPersonal(docenteId: string, fecha: string): Promise<string[]> {
    const filas = await this.db
      .selectDistinct({ fecha: sesionesClase.fecha })
      .from(sesionesClase)
      .innerJoin(
        aniosAcademicos,
        and(
          lte(aniosAcademicos.fechaInicio, fecha),
          gte(aniosAcademicos.fechaFin, fecha),
          lte(aniosAcademicos.fechaInicio, sesionesClase.fecha),
          gte(aniosAcademicos.fechaFin, sesionesClase.fecha),
        ),
      )
      .where(
        and(
          eq(sesionesClase.docenteId, docenteId),
          eq(sesionesClase.estado, "justificada"),
          eq(sesionesClase.justificacionMotivoCodigo, "permiso_personal"),
        ),
      );
    return filas.map((f) => f.fecha);
  }
}
