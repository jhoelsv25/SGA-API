import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import { importacionesAsistencia, marcaciones, turnos } from "../../../core/database/schema";
import { clasesDeDocentes } from "../../marcaciones/repositories/clases-docente.query";
import type { BloqueDeClase } from "../../marcaciones/utils";
import type { EstadoImportacion } from "../constants/importacion-asistencia.constants";
import type {
  DatosImportacion,
  FilaImportacion,
  MarcacionNueva,
  TurnoPersonal,
} from "../interfaces/importacion-asistencia.interfaces";

const columnas = {
  id: importacionesAsistencia.id,
  codigo: importacionesAsistencia.codigo,
  periodoDesde: importacionesAsistencia.periodoDesde,
  periodoHasta: importacionesAsistencia.periodoHasta,
  estado: importacionesAsistencia.estado,
  nombreArchivo: importacionesAsistencia.nombreArchivo,
  archivoUrl: importacionesAsistencia.archivoUrl,
  hoja: importacionesAsistencia.hoja,
  datos: importacionesAsistencia.datos,
  creadaPorId: importacionesAsistencia.creadaPorId,
  creadaEn: importacionesAsistencia.creadaEn,
  confirmadaEn: importacionesAsistencia.confirmadaEn,
  cerradaEn: importacionesAsistencia.cerradaEn,
};

type FilaCruda = Omit<FilaImportacion, "datos" | "estado"> & { datos: unknown; estado: string };

const aFila = (f: FilaCruda): FilaImportacion => ({
  ...f,
  estado: f.estado as EstadoImportacion,
  datos: f.datos as DatosImportacion,
});

@Injectable()
export class ImportacionAsistenciaRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async buscar(id: string): Promise<FilaImportacion | null> {
    const [fila] = await this.db
      .select(columnas)
      .from(importacionesAsistencia)
      .where(eq(importacionesAsistencia.id, id))
      .limit(1);
    return fila ? aFila(fila) : null;
  }

  /** Importaciones del mes (de la más reciente a la más antigua). */
  async delMes(periodoDesde: string): Promise<FilaImportacion[]> {
    const filas = await this.db
      .select(columnas)
      .from(importacionesAsistencia)
      .where(eq(importacionesAsistencia.periodoDesde, periodoDesde))
      .orderBy(desc(importacionesAsistencia.creadaEn));
    return filas.map(aFila);
  }

  async recientes(limite = 24): Promise<FilaImportacion[]> {
    const filas = await this.db
      .select(columnas)
      .from(importacionesAsistencia)
      .orderBy(desc(importacionesAsistencia.periodoDesde), desc(importacionesAsistencia.creadaEn))
      .limit(limite);
    return filas.map(aFila);
  }

  async contarDelMes(periodoDesde: string): Promise<number> {
    const [fila] = await this.db
      .select({ total: sql<number>`count(*)::int` })
      .from(importacionesAsistencia)
      .where(eq(importacionesAsistencia.periodoDesde, periodoDesde));
    return fila?.total ?? 0;
  }

  async crear(datos: {
    codigo: string;
    periodoDesde: string;
    periodoHasta: string;
    nombreArchivo: string;
    archivoUrl: string | null;
    hoja: string;
    datos: DatosImportacion;
    creadaPorId: string;
  }): Promise<FilaImportacion> {
    const [fila] = await this.db.insert(importacionesAsistencia).values(datos).returning(columnas);
    return aFila(fila);
  }

  async guardarDatos(id: string, datos: DatosImportacion): Promise<void> {
    await this.db
      .update(importacionesAsistencia)
      .set({ datos })
      .where(eq(importacionesAsistencia.id, id));
  }

  async descartar(id: string): Promise<void> {
    await this.db
      .delete(importacionesAsistencia)
      .where(
        and(eq(importacionesAsistencia.id, id), eq(importacionesAsistencia.estado, "borrador")),
      );
  }

  async turnosDelPersonal(): Promise<TurnoPersonal[]> {
    return this.db
      .select({
        id: turnos.id,
        aplicaA: turnos.aplicaA,
        horaEntrada: sql<string>`${turnos.horaEntrada}::text`,
        horaSalida: sql<string>`${turnos.horaSalida}::text`,
        diasLaborables: turnos.diasLaborables,
      })
      .from(turnos)
      .where(
        and(eq(turnos.activo, true), inArray(turnos.aplicaA, ["docentes", "administrativos"])),
      );
  }

  clasesDe(
    personaIds: readonly string[],
    fechas: readonly string[],
  ): Promise<Map<string, BloqueDeClase[]>> {
    return clasesDeDocentes(this.db, personaIds, fechas);
  }

  /**
   * Deja el mes como lo importado: borra las marcaciones de la importación reemplazada, inserta las
   * nuevas conservando las justificaciones ya hechas sobre la misma persona, fecha y tipo, y actualiza
   * los estados. Todo en una transacción.
   */
  async confirmar(params: {
    importacionId: string;
    reemplazadaId: string | null;
    nuevas: MarcacionNueva[];
    usuarioId: string;
  }): Promise<number> {
    return this.db.transaction(async (tx) => {
      const justificadas = new Map<
        string,
        {
          justificada: boolean;
          motivoJustificacion: string | null;
          justificadaPorId: string | null;
          justificadaEn: string | null;
        }
      >();
      if (params.reemplazadaId) {
        const previas = await tx
          .select({
            personaId: marcaciones.personaId,
            tipo: marcaciones.tipo,
            fecha: sql<string>`${marcaciones.fechaHora}::date::text`,
            justificada: marcaciones.justificada,
            motivoJustificacion: marcaciones.motivoJustificacion,
            justificadaPorId: marcaciones.justificadaPorId,
            justificadaEn: marcaciones.justificadaEn,
          })
          .from(marcaciones)
          .where(eq(marcaciones.importacionId, params.reemplazadaId));
        for (const p of previas) {
          if (p.justificada) justificadas.set(`${p.personaId}|${p.fecha}|${p.tipo}`, p);
        }
        await tx.delete(marcaciones).where(eq(marcaciones.importacionId, params.reemplazadaId));
        await tx
          .update(importacionesAsistencia)
          .set({ estado: "reemplazada" })
          .where(eq(importacionesAsistencia.id, params.reemplazadaId));
      }
      const filas = params.nuevas.map((m) => {
        const previa = justificadas.get(`${m.personaId}|${m.fecha}|${m.tipo}`);
        return {
          personaId: m.personaId,
          turnoId: m.turnoId,
          tipo: m.tipo,
          fechaHora: m.fechaHora,
          origen: "biometrico",
          resultado: m.resultado,
          minutosTardanza: m.minutosTardanza,
          importacionId: params.importacionId,
          ...(previa ?? {}),
        };
      });
      for (let i = 0; i < filas.length; i += 500) {
        await tx
          .insert(marcaciones)
          .values(filas.slice(i, i + 500))
          .onConflictDoNothing();
      }
      await tx
        .update(importacionesAsistencia)
        .set({
          estado: "confirmada",
          confirmadaPorId: params.usuarioId,
          confirmadaEn: sql`CURRENT_TIMESTAMP`,
        })
        .where(eq(importacionesAsistencia.id, params.importacionId));
      return filas.length;
    });
  }

  async cerrar(id: string, usuarioId: string): Promise<void> {
    await this.db
      .update(importacionesAsistencia)
      .set({ estado: "cerrada", cerradaPorId: usuarioId, cerradaEn: sql`CURRENT_TIMESTAMP` })
      .where(eq(importacionesAsistencia.id, id));
  }

  /** Marcaciones del reloj ya registradas en el mes que no vienen de una importación (flujo anterior). */
  async marcacionesSinImportacion(periodoDesde: string, periodoHasta: string): Promise<number> {
    const [fila] = await this.db
      .select({ total: sql<number>`count(*)::int` })
      .from(marcaciones)
      .where(
        and(
          eq(marcaciones.origen, "biometrico"),
          sql`${marcaciones.importacionId} IS NULL`,
          gte(marcaciones.fechaHora, `${periodoDesde} 00:00:00`),
          lte(marcaciones.fechaHora, `${periodoHasta} 23:59:59`),
        ),
      );
    return fila?.total ?? 0;
  }
}
