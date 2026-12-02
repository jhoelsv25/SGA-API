import { PgDialect } from "drizzle-orm/pg-core";
import type { SQL } from "drizzle-orm";
import { BiometricoRepository } from "@/features/biometrico/repositories";

describe("BiometricoRepository.registrarSincronizacion", () => {
  it("al actualizar conserva la mayor ultima_marca y no retrocede con una menor", async () => {
    let conflicto: { set: Record<string, unknown> } | undefined;
    let insertado: Record<string, unknown> | undefined;
    const db = {
      insert: () => ({
        values: (valores: Record<string, unknown>) => {
          insertado = valores;
          return {
            onConflictDoUpdate: (c: { set: Record<string, unknown> }) => {
              conflicto = c;
              return Promise.resolve();
            },
          };
        },
      }),
    };
    const repo = new BiometricoRepository(db as never);

    await repo.registrarSincronizacion("ZK-1", "2026-11-29 07:00:00", "PC-1");

    // El valor recibido (menor) solo se usa al insertar; en el conflicto manda GREATEST(actual, recibido).
    expect(insertado).toMatchObject({ relojSerie: "ZK-1", ultimaMarca: "2026-11-29 07:00:00" });
    const { sql } = new PgDialect().sqlToQuery(conflicto!.set.ultimaMarca as SQL);
    expect(sql).toBe(
      'GREATEST("sincronizaciones_biometrico"."ultima_marca", EXCLUDED.ultima_marca)',
    );
    expect(conflicto!.set.equipo).toBe("PC-1");
    expect(conflicto!.set.ultimaSincronizacion).toBeDefined();
  });
});
