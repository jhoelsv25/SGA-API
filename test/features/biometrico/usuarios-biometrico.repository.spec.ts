import { PgDialect } from "drizzle-orm/pg-core";
import type { SQL } from "drizzle-orm";
import { UsuariosBiometricoRepository } from "@/features/biometrico/repositories";

/** Un `db` falso que anota lo que se escribe dentro de la transacción. */
function dbFalso(existentes: string[], ausentes: string[]) {
  const registro = {
    inserts: [] as Record<string, unknown>[][],
    conflicto: undefined as { target: unknown; set: Record<string, unknown> } | undefined,
    actualizado: undefined as Record<string, unknown> | undefined,
    where: undefined as SQL | undefined,
  };
  const tx = {
    select: () => ({
      from: () => ({ where: () => Promise.resolve(existentes.map((codigo) => ({ codigo }))) }),
    }),
    insert: () => ({
      values: (v: Record<string, unknown>[]) => {
        registro.inserts.push(v);
        return {
          onConflictDoUpdate: (c: { target: unknown; set: Record<string, unknown> }) => {
            registro.conflicto = c;
            return Promise.resolve();
          },
        };
      },
    }),
    update: () => ({
      set: (s: Record<string, unknown>) => {
        registro.actualizado = s;
        return {
          where: (w: SQL) => {
            registro.where = w;
            return { returning: () => Promise.resolve(ausentes.map((codigo) => ({ codigo }))) };
          },
        };
      },
    }),
  };
  return { registro, db: { transaction: (fn: (t: typeof tx) => unknown) => fn(tx) } };
}

describe("UsuariosBiometricoRepository.guardarFoto", () => {
  const usuario = (codigo: string) => ({ codigo, nombre: "N", privilegio: 0, habilitado: true });

  it("cuenta nuevos y actualizados, y marca ausentes sin borrar", async () => {
    const { db, registro } = dbFalso(["1", "2"], ["3"]);
    const repo = new UsuariosBiometricoRepository(db as never);

    const r = await repo.guardarFoto("ZK-1", [usuario("1"), usuario("2"), usuario("9")]);

    expect(r).toEqual({ nuevos: 1, actualizados: 2, yaNoEstan: 1 });
    expect(registro.inserts).toHaveLength(1);
    expect(registro.inserts[0][0]).toMatchObject({ relojSerie: "ZK-1", codigoUsuario: "1" });
    // Nunca se borra: solo se pone en_reloj = false.
    expect(registro.actualizado).toEqual({ enReloj: false });
  });

  it("al actualizar renueva visto_en y vuelve a poner en_reloj", async () => {
    const { db, registro } = dbFalso([], []);
    await new UsuariosBiometricoRepository(db as never).guardarFoto("ZK-1", [usuario("1")]);
    const dialecto = new PgDialect();
    expect(dialecto.sqlToQuery(registro.conflicto!.set.vistoEn as SQL).sql).toBe("now()");
    expect(registro.conflicto!.set.enReloj).toBe(true);
    // Los ausentes son los de esa serie que siguen en el reloj y no se vieron en esta transacción.
    const { sql } = dialecto.sqlToQuery(registro.where!);
    expect(sql).toContain('"reloj_serie" = $1');
    expect(sql).toContain('"visto_en" < now()');
  });

  it("agrupa los inserts en lotes de 1000", async () => {
    const { db, registro } = dbFalso([], []);
    const muchos = Array.from({ length: 2500 }, (_, i) => usuario(String(i + 1)));
    await new UsuariosBiometricoRepository(db as never).guardarFoto("ZK-1", muchos);
    expect(registro.inserts.map((l) => l.length)).toEqual([1000, 1000, 500]);
  });
});
