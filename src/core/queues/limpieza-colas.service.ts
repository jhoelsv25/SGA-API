import { readdir, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { getQueueToken, InjectQueue } from "@nestjs/bullmq";
import { Inject, Injectable, Logger, OnModuleInit, Optional } from "@nestjs/common";
import { ModuleRef } from "@nestjs/core";
import { Queue } from "bullmq";
import { lt, or, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../database";
import { AuditService } from "../../common/services/audit.service";
import { comunicadosDestinatariosArchivados, notificaciones, sesiones } from "../database/schema";
import {
  CRON_LIMPIEZA_COLAS,
  CRON_LIMPIEZA_NOTIFICACIONES,
  DIRECTORIOS_TEMPORALES_UPLOADS,
  GRACIA_LIMPIEZA_COMPLETADOS_MS,
  GRACIA_LIMPIEZA_FALLIDOS_MS,
  JOB_LIMPIAR_COLAS,
  JOB_LIMPIAR_NOTIFICACIONES,
  LIMITE_POR_BARRIDO_LIMPIEZA,
  QUEUES,
  RETENCION_ARCHIVOS_TEMP_MS,
  RETENCION_SESIONES_EXPIRADAS_MS,
  ZONA_HORARIA_LIMPIEZA,
} from "./queues.constants";

export interface ResumenLimpiezaColas {
  colasRevisadas: number;
  completadosEliminados: number;
  fallidosEliminados: number;
  errores: number;
}

export interface ResumenLimpiezaTemporales {
  elementosEliminados: number;
  errores: number;
}

export interface ResumenMantenimientoDiario {
  colas: ResumenLimpiezaColas;
  temporales: ResumenLimpiezaTemporales;
  sesionesEliminadas: number;
}

/**
 * Servicio de mantenimiento diario del backend.
 * Programa un cron a las 03:00 a. m. (hora Lima) que:
 * 1. Barre jobs completados/fallidos antiguos en las colas BullMQ de Redis.
 * 2. Elimina archivos y carpetas temporales huérfanos en `uploads/` (>24 h).
 * 3. Depura sesiones expiradas o cerradas antiguas en PostgreSQL (>30 días).
 */
@Injectable()
export class LimpiezaColasService implements OnModuleInit {
  private readonly logger = new Logger(LimpiezaColasService.name);

  constructor(
    private readonly moduleRef: ModuleRef,
    @Optional()
    @InjectQueue(QUEUES.MANTENIMIENTO)
    private readonly colaMantenimiento?: Queue,
    @Optional()
    @Inject(DRIZZLE)
    private readonly db?: Database,
    @Optional() private readonly auditService?: AuditService,
  ) {}

  async onModuleInit(): Promise<void> {
    if (!this.colaMantenimiento) return;
    try {
      await this.colaMantenimiento.upsertJobScheduler(
        JOB_LIMPIAR_COLAS,
        { pattern: CRON_LIMPIEZA_COLAS, tz: ZONA_HORARIA_LIMPIEZA },
        { name: JOB_LIMPIAR_COLAS, data: {} },
      );
    } catch (error) {
      this.logger.warn(
        `No se pudo programar la limpieza diaria de colas: ${(error as Error).message}`,
      );
    }
    try {
      await this.colaMantenimiento.upsertJobScheduler(
        JOB_LIMPIAR_NOTIFICACIONES,
        { pattern: CRON_LIMPIEZA_NOTIFICACIONES, tz: ZONA_HORARIA_LIMPIEZA },
        {
          name: JOB_LIMPIAR_NOTIFICACIONES,
          data: {},
          opts: { attempts: 3, backoff: { type: "exponential", delay: 60_000 } },
        },
      );
    } catch (error) {
      this.logger.warn(
        `No se pudo programar la limpieza semanal de notificaciones: ${(error as Error).message}`,
      );
    }
  }

  /**
   * Ejecuta todas las tareas de mantenimiento diario de forma aislada.
   */
  async ejecutarMantenimientoDiario(): Promise<ResumenMantenimientoDiario> {
    const colas = await this.limpiarColas();
    const temporales = await this.limpiarTemporalesDisco();
    const sesionesEliminadas = await this.limpiarSesionesExpiradas();
    return { colas, temporales, sesionesEliminadas };
  }

  /**
   * Recorre todas las colas registradas en el contenedor de NestJS y elimina
   * jobs completados (>24h) y fallidos (>7d) que puedan haber quedado acumulados.
   */
  async limpiarColas(): Promise<ResumenLimpiezaColas> {
    const resumen: ResumenLimpiezaColas = {
      colasRevisadas: 0,
      completadosEliminados: 0,
      fallidosEliminados: 0,
      errores: 0,
    };

    for (const nombreCola of Object.values(QUEUES)) {
      const cola = this.obtenerCola(nombreCola);
      if (!cola) continue;

      resumen.colasRevisadas += 1;
      try {
        const completados = await cola.clean(
          GRACIA_LIMPIEZA_COMPLETADOS_MS,
          LIMITE_POR_BARRIDO_LIMPIEZA,
          "completed",
        );
        const fallidos = await cola.clean(
          GRACIA_LIMPIEZA_FALLIDOS_MS,
          LIMITE_POR_BARRIDO_LIMPIEZA,
          "failed",
        );
        resumen.completadosEliminados += completados.length;
        resumen.fallidosEliminados += fallidos.length;
      } catch (error) {
        resumen.errores += 1;
        this.logger.warn(`Error al limpiar la cola ${nombreCola}: ${(error as Error).message}`);
      }
    }

    this.logger.log(
      `Limpieza de colas Redis finalizada: ${resumen.colasRevisadas} colas revisadas, ${resumen.completadosEliminados} completados y ${resumen.fallidosEliminados} fallidos eliminados (${resumen.errores} errores).`,
    );

    return resumen;
  }

  /**
   * Elimina archivos o subcarpetas con más de 24 horas en los directorios
   * temporales de `uploads/` (`reportes-temp` y `temp-fotos`).
   */
  async limpiarTemporalesDisco(
    raizUploads: string = join(process.cwd(), "uploads"),
  ): Promise<ResumenLimpiezaTemporales> {
    const resumen: ResumenLimpiezaTemporales = { elementosEliminados: 0, errores: 0 };
    const limiteMs = Date.now() - RETENCION_ARCHIVOS_TEMP_MS;

    for (const subcarpeta of DIRECTORIOS_TEMPORALES_UPLOADS) {
      const rutaCarpeta = join(raizUploads, subcarpeta);
      let entradas: string[];
      try {
        entradas = await readdir(rutaCarpeta);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") {
          continue;
        }
        resumen.errores += 1;
        this.logger.warn(
          `No se pudo leer el directorio temporal ${subcarpeta}: ${(error as Error).message}`,
        );
        continue;
      }

      for (const entrada of entradas) {
        const rutaElemento = join(rutaCarpeta, entrada);
        try {
          const info = await stat(rutaElemento);
          if (info.mtimeMs < limiteMs) {
            await rm(rutaElemento, { recursive: true, force: true });
            resumen.elementosEliminados += 1;
          }
        } catch (error) {
          resumen.errores += 1;
          this.logger.warn(
            `No se pudo eliminar el temporal ${subcarpeta}/${entrada}: ${(error as Error).message}`,
          );
        }
      }
    }

    this.logger.log(
      `Limpieza de temporales en disco finalizada: ${resumen.elementosEliminados} elementos eliminados (${resumen.errores} errores).`,
    );

    return resumen;
  }

  /**
   * Elimina de PostgreSQL las sesiones expiradas o cerradas con más de 30 días.
   */
  async limpiarSesionesExpiradas(): Promise<number> {
    if (!this.db) return 0;

    const fechaCorte = new Date(Date.now() - RETENCION_SESIONES_EXPIRADAS_MS).toISOString();
    try {
      const eliminadas = await this.db
        .delete(sesiones)
        .where(or(lt(sesiones.expiraEn, fechaCorte), lt(sesiones.cerradaEn, fechaCorte)))
        .returning({ id: sesiones.id });

      this.logger.log(
        `Limpieza de sesiones expiradas finalizada: ${eliminadas.length} registros eliminados.`,
      );
      return eliminadas.length;
    } catch (error) {
      this.logger.warn(
        `Error al limpiar sesiones expiradas en PostgreSQL: ${(error as Error).message}`,
      );
      return 0;
    }
  }

  async limpiarNotificacionesAntiguas(): Promise<number> {
    if (!this.db) throw new Error("PostgreSQL no está disponible para limpiar notificaciones.");

    const resultado = await this.db.execute<{ total: number }>(sql`
      WITH eliminadas AS (
        DELETE FROM ${notificaciones}
        WHERE ${notificaciones.creadoEn} < LOCALTIMESTAMP - INTERVAL '1 month'
        RETURNING comunicado_id, usuario_id, leida, leida_en
      ), destinatarios_archivados AS (
        INSERT INTO ${comunicadosDestinatariosArchivados} AS archivadas
          (comunicado_id, usuario_id, leida_en)
        SELECT comunicado_id, usuario_id, MAX(leida_en) FILTER (WHERE leida)
        FROM eliminadas
        WHERE comunicado_id IS NOT NULL
        GROUP BY comunicado_id, usuario_id
        ON CONFLICT (comunicado_id, usuario_id) DO UPDATE
        SET leida_en = COALESCE(archivadas.leida_en, EXCLUDED.leida_en)
      )
      SELECT COUNT(*)::int AS total FROM eliminadas
    `);
    const eliminadas = resultado.rows[0]?.total ?? 0;

    if (eliminadas > 0) {
      await this.auditService?.log({
        accion: "eliminar",
        tabla: "notificaciones",
        valorAnterior: { cantidad: eliminadas },
        valorNuevo: { proceso: JOB_LIMPIAR_NOTIFICACIONES, retencionMeses: 1 },
      });
    }

    this.logger.log(`Limpieza semanal de notificaciones finalizada: ${eliminadas} eliminadas.`);
    return eliminadas;
  }

  private obtenerCola(nombreCola: string): Queue | null {
    try {
      return this.moduleRef.get<Queue>(getQueueToken(nombreCola), { strict: false });
    } catch {
      return null;
    }
  }
}
