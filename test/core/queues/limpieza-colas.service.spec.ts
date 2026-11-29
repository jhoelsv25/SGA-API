import { mkdtemp, mkdir, rm, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getQueueToken } from "@nestjs/bullmq";
import { ModuleRef } from "@nestjs/core";
import { Queue } from "bullmq";
import { Database } from "@/core/database";
import {
  CRON_LIMPIEZA_COLAS,
  GRACIA_LIMPIEZA_COMPLETADOS_MS,
  GRACIA_LIMPIEZA_FALLIDOS_MS,
  JOB_LIMPIAR_COLAS,
  LIMITE_POR_BARRIDO_LIMPIEZA,
  LimpiezaColasService,
  QUEUES,
  ZONA_HORARIA_LIMPIEZA,
} from "@/core/queues";

describe("LimpiezaColasService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("debe programar el cron diario de limpieza de colas al iniciar el módulo", async () => {
    const upsertJobScheduler = jest.fn().mockResolvedValue(undefined);
    const colaMantenimiento = { upsertJobScheduler } as unknown as Queue;
    const moduleRef = { get: jest.fn() } as unknown as ModuleRef;

    const service = new LimpiezaColasService(moduleRef, colaMantenimiento);
    await service.onModuleInit();

    expect(upsertJobScheduler).toHaveBeenCalledWith(
      JOB_LIMPIAR_COLAS,
      { pattern: CRON_LIMPIEZA_COLAS, tz: ZONA_HORARIA_LIMPIEZA },
      { name: JOB_LIMPIAR_COLAS, data: {} },
    );
  });

  it("no debe lanzar error si Redis falla al registrar el cron", async () => {
    const upsertJobScheduler = jest.fn().mockRejectedValue(new Error("Redis caído"));
    const colaMantenimiento = { upsertJobScheduler } as unknown as Queue;
    const moduleRef = { get: jest.fn() } as unknown as ModuleRef;

    const service = new LimpiezaColasService(moduleRef, colaMantenimiento);

    await expect(service.onModuleInit()).resolves.toBeUndefined();
  });

  it("debe limpiar jobs completados y fallidos en las colas registradas y omitir las no registradas", async () => {
    const cleanAudit = jest.fn().mockResolvedValueOnce(["1", "2"]).mockResolvedValueOnce(["3"]);
    const cleanAula = jest.fn().mockResolvedValueOnce(["4"]).mockResolvedValueOnce([]);

    const colas = new Map<string, Queue>([
      [getQueueToken(QUEUES.AUDIT), { clean: cleanAudit } as unknown as Queue],
      [getQueueToken(QUEUES.AULA_VIRTUAL), { clean: cleanAula } as unknown as Queue],
    ]);

    const moduleRef = {
      get: jest.fn((token: string) => {
        const encontrada = colas.get(token);
        if (!encontrada) {
          throw new Error("No registrada");
        }
        return encontrada;
      }),
    } as unknown as ModuleRef;

    const service = new LimpiezaColasService(moduleRef);
    const resumen = await service.limpiarColas();

    expect(resumen).toEqual({
      colasRevisadas: 2,
      completadosEliminados: 3,
      fallidosEliminados: 1,
      errores: 0,
    });
    expect(cleanAudit).toHaveBeenNthCalledWith(
      1,
      GRACIA_LIMPIEZA_COMPLETADOS_MS,
      LIMITE_POR_BARRIDO_LIMPIEZA,
      "completed",
    );
    expect(cleanAudit).toHaveBeenNthCalledWith(
      2,
      GRACIA_LIMPIEZA_FALLIDOS_MS,
      LIMITE_POR_BARRIDO_LIMPIEZA,
      "failed",
    );
  });

  it("debe continuar con el resto de colas si una cola falla al limpiar", async () => {
    const cleanConError = jest.fn().mockRejectedValue(new Error("Timeout Redis"));
    const cleanOk = jest.fn().mockResolvedValueOnce(["10"]).mockResolvedValueOnce([]);

    const colas = new Map<string, Queue>([
      [getQueueToken(QUEUES.AUDIT), { clean: cleanConError } as unknown as Queue],
      [getQueueToken(QUEUES.NOTIFICATIONS), { clean: cleanOk } as unknown as Queue],
    ]);

    const moduleRef = {
      get: jest.fn((token: string) => {
        const encontrada = colas.get(token);
        if (!encontrada) {
          throw new Error("No registrada");
        }
        return encontrada;
      }),
    } as unknown as ModuleRef;

    const service = new LimpiezaColasService(moduleRef);
    const resumen = await service.limpiarColas();

    expect(resumen).toEqual({
      colasRevisadas: 2,
      completadosEliminados: 1,
      fallidosEliminados: 0,
      errores: 1,
    });
  });

  it("debe eliminar archivos y carpetas temporales antiguos y conservar los recientes", async () => {
    const raizTemp = await mkdtemp(join(tmpdir(), "sga-limpieza-"));
    try {
      const dirReportes = join(raizTemp, "reportes-temp");
      const dirFotos = join(raizTemp, "temp-fotos");
      await mkdir(dirReportes, { recursive: true });
      await mkdir(dirFotos, { recursive: true });

      const archivoViejo = join(dirReportes, "viejo.xlsx");
      const archivoReciente = join(dirReportes, "reciente.xlsx");
      const carpetaVieja = join(dirFotos, "lote-viejo");

      await writeFile(archivoViejo, "excel-viejo");
      await writeFile(archivoReciente, "excel-reciente");
      await mkdir(carpetaVieja, { recursive: true });
      await writeFile(join(carpetaVieja, "foto.jpg"), "img");

      const hace48Horas = new Date(Date.now() - 48 * 60 * 60 * 1000);
      await utimes(archivoViejo, hace48Horas, hace48Horas);
      await utimes(carpetaVieja, hace48Horas, hace48Horas);

      const moduleRef = { get: jest.fn() } as unknown as ModuleRef;
      const service = new LimpiezaColasService(moduleRef);
      const resumen = await service.limpiarTemporalesDisco(raizTemp);

      expect(resumen).toEqual({ elementosEliminados: 2, errores: 0 });
    } finally {
      await rm(raizTemp, { recursive: true, force: true });
    }
  });

  it("debe eliminar sesiones expiradas o cerradas antiguas en PostgreSQL", async () => {
    const returning = jest.fn().mockResolvedValue([{ id: "s1" }, { id: "s2" }]);
    const where = jest.fn().mockReturnValue({ returning });
    const mockDb = {
      delete: jest.fn().mockReturnValue({ where }),
    } as unknown as Database;
    const moduleRef = { get: jest.fn() } as unknown as ModuleRef;

    const service = new LimpiezaColasService(moduleRef, undefined, mockDb);
    const eliminadas = await service.limpiarSesionesExpiradas();

    expect(eliminadas).toBe(2);
    expect(mockDb.delete).toHaveBeenCalledTimes(1);
  });

  it("debe devolver 0 sin fallar si PostgreSQL arroja error al limpiar sesiones", async () => {
    const returning = jest.fn().mockRejectedValue(new Error("Conexión perdida"));
    const where = jest.fn().mockReturnValue({ returning });
    const mockDb = {
      delete: jest.fn().mockReturnValue({ where }),
    } as unknown as Database;
    const moduleRef = { get: jest.fn() } as unknown as ModuleRef;

    const service = new LimpiezaColasService(moduleRef, undefined, mockDb);
    const eliminadas = await service.limpiarSesionesExpiradas();

    expect(eliminadas).toBe(0);
  });
});
