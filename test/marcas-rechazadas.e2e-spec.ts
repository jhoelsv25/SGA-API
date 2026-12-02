/**
 * E2E del repositorio de marcas rechazadas del reloj contra la base REAL del `.env`: listar, resumen, reabrir las
 * «sin persona» (idempotente) y descartar. Solo con `E2E_BD_REAL=si`; usa un reloj propio y lo borra al terminar.
 *   E2E_BD_REAL=si npm run test:e2e -- marcas-rechazadas
 */
import { readFileSync } from "node:fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../src/core/database/schema";
import {
  MarcacionesBiometricasRepository,
  MOTIVO_SIN_PERSONA,
} from "../src/features/marcaciones/repositories/marcaciones-biometricas.repository";

const describeSiHabilitado = process.env.E2E_BD_REAL === "si" ? describe : describe.skip;

describeSiHabilitado("MarcacionesBiometricasRepository — marcas rechazadas (BD real)", () => {
  let pool: Pool;
  let repo: MarcacionesBiometricasRepository;
  const reloj = `E2E-MR-${Date.now()}`;
  const hoy = new Date().toISOString().slice(0, 10);
  const rango = { desde: hoy, hasta: hoy };

  beforeAll(async () => {
    const linea = readFileSync(".env", "utf8")
      .split("\n")
      .find((l) => l.startsWith("DATABASE_URL="));
    const url = process.env.DATABASE_URL ?? linea?.slice("DATABASE_URL=".length).trim();
    if (!url) throw new Error("Falta DATABASE_URL.");
    pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });
    repo = new MarcacionesBiometricasRepository(drizzle(pool, { schema, casing: "snake_case" }));
    await pool.query(
      `INSERT INTO marcaciones_biometricas (reloj_serie, codigo_usuario, fecha_hora, estado, motivo_rechazo) VALUES
       ($1,'SIM-901', now()::date + time '07:00','rechazada',$2),
       ($1,'SIM-901', now()::date + time '07:01','rechazada',$2),
       ($1,'SIM-902', now()::date + time '07:02','rechazada','Se ignoró: rebote'),
       ($1,'SIM-903', now()::date + time '07:03','procesada',NULL)`,
      [reloj, MOTIVO_SIN_PERSONA],
    );
  });

  afterAll(async () => {
    await pool.query("DELETE FROM marcaciones_biometricas WHERE reloj_serie = $1", [reloj]);
    await pool.end();
  });

  it("lista solo rechazadas, filtra por código y pagina", async () => {
    const todas = await repo.listarRechazadas({ ...rango, codigo: "SIM-90" }, 1, 2);
    expect(todas.total).toBe(3);
    expect(todas.datos).toHaveLength(2);
    const una = await repo.listarRechazadas({ ...rango, codigo: "SIM-902" }, 1, 25);
    expect(una.datos.map((d) => d.codigoUsuario)).toEqual(["SIM-902"]);
  });

  it("el resumen pone primero el código con más rechazos", async () => {
    const { porCodigo } = await repo.resumenRechazadas(rango);
    const mios = porCodigo.filter((c) => c.codigoUsuario.startsWith("SIM-90"));
    expect(mios[0]).toMatchObject({ codigoUsuario: "SIM-901", total: 2, sinPersona: 2 });
  });

  it("reabrir «sin persona» es idempotente y no toca otros motivos", async () => {
    expect(await repo.reabrirSinPersona("SIM-901", reloj)).toBe(2);
    expect(await repo.reabrirSinPersona("SIM-901", reloj)).toBe(0);
    expect(await repo.reabrirSinPersona("SIM-902", reloj)).toBe(0);
    const { rows } = await pool.query<{ estado: string }>(
      "SELECT estado FROM marcaciones_biometricas WHERE reloj_serie=$1 AND codigo_usuario='SIM-901'",
      [reloj],
    );
    expect(rows.every((r) => r.estado === "pendiente")).toBe(true);
  });

  it("descartar las saca de la lista y las conserva, con su motivo", async () => {
    const { datos } = await repo.listarRechazadas({ ...rango, codigo: "SIM-902" }, 1, 25);
    expect(await repo.descartar([datos[0].id])).toEqual([datos[0].id]);
    expect(await repo.descartar([datos[0].id])).toEqual([]);
    const despues = await repo.listarRechazadas({ ...rango, codigo: "SIM-902" }, 1, 25);
    expect(despues.total).toBe(0);
    const { rows } = await pool.query(
      "SELECT estado, motivo_rechazo FROM marcaciones_biometricas WHERE id=$1",
      [datos[0].id],
    );
    expect(rows[0]).toEqual({ estado: "descartada", motivo_rechazo: "Se ignoró: rebote" });
  });
});
