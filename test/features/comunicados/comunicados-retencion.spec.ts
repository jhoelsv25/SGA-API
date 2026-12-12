import type { SQL } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import type { Database } from "@/core/database";
import { ComunicadosRepository } from "@/features/comunicados/repositories/comunicados.repository";

describe("Historial de comunicados tras la limpieza de notificaciones", () => {
  it("marca leído el comunicado aunque su notificación se haya archivado", async () => {
    const execute = jest.fn((_sentencia: SQL) => Promise.resolve({ rowCount: 0 }));
    execute.mockResolvedValueOnce({ rowCount: 0 }).mockResolvedValueOnce({ rowCount: 1 });
    const repo = new ComunicadosRepository({
      transaction: (operacion: (tx: { execute: typeof execute }) => Promise<unknown>) =>
        operacion({ execute }),
    } as unknown as Database);

    await expect(repo.marcarLectura("comunicado", "usuario")).resolves.toBe(true);

    const dialecto = new PgDialect();
    const consultas = execute.mock.calls.map(([sentencia]) => dialecto.sqlToQuery(sentencia));
    expect(consultas[0].sql).toContain("UPDATE notificaciones");
    expect(consultas[1].sql).toContain("UPDATE comunicados_destinatarios_archivados");
    expect(consultas[1].params).toEqual(["comunicado", "usuario"]);
  });
});
