/**
 * E2E del repositorio de equipos de acceso con plataforma 4 (agente biométrico) contra la base REAL del `.env`.
 * Verifica que la restricción `ck_equipos_acceso_plataforma` admita el 4 (migración 0062).
 *
 * Solo corre con `E2E_BD_REAL=si`; crea su propia solicitud y la borra al terminar.
 *   E2E_BD_REAL=si npm run test:e2e -- equipos-acceso-agente
 */
import { drizzle } from "drizzle-orm/node-postgres";
import { readFileSync } from "node:fs";
import { Pool } from "pg";
import * as schema from "../src/core/database/schema";
import { PLATAFORMA_AGENTE_BIOMETRICO } from "../src/features/equipos-acceso/constants";
import { EquiposAccesoRepository } from "../src/features/equipos-acceso/repositories/equipos-acceso.repository";

const describeSiHabilitado = process.env.E2E_BD_REAL === "si" ? describe : describe.skip;

describeSiHabilitado("EquiposAccesoRepository.crearSolicitud con plataforma 4 (BD real)", () => {
  let pool: Pool;
  let repo: EquiposAccesoRepository;
  const hash = `e2e-agente-${Date.now()}`;
  let usuarioId: string;

  beforeAll(async () => {
    const linea = readFileSync(".env", "utf8")
      .split("\n")
      .find((l) => l.startsWith("DATABASE_URL="));
    const url: string | undefined = process.env.DATABASE_URL ?? linea?.slice(13).trim();
    if (!url) throw new Error("Falta DATABASE_URL.");
    pool = new Pool({
      connectionString: url,
      ssl: /@(localhost|127\.0\.0\.1)[:/]/.test(url) ? false : { rejectUnauthorized: false },
    });
    const db = drizzle(pool, { schema, casing: "snake_case" });
    repo = new EquiposAccesoRepository(db);
    const usuario = await repo.findUsuarioPorCuenta("biometrico");
    if (!usuario) throw new Error("Falta la cuenta de servicio «biometrico» (ejecuta el seed).");
    usuarioId = usuario.id;
  });

  afterAll(async () => {
    await pool.query("DELETE FROM equipos_acceso WHERE equipo_hash = $1", [hash]);
    await pool.end();
  });

  it("registra la solicitud pendiente y es idempotente por cuenta + equipoHash", async () => {
    const datos = {
      usuarioId,
      equipoHash: hash,
      nombre: "PC e2e reloj",
      plataforma: PLATAFORMA_AGENTE_BIOMETRICO,
    };
    const primera = await repo.crearSolicitud(datos);
    const segunda = await repo.crearSolicitud(datos);

    expect(primera.creada).toBe(true);
    expect(primera.equipo.estado).toBe(1);
    expect(segunda.creada).toBe(false);
    expect(segunda.equipo.id).toBe(primera.equipo.id);

    const { rows } = await pool.query(
      "SELECT count(*)::int AS n, max(plataforma) AS p FROM equipos_acceso WHERE equipo_hash = $1",
      [hash],
    );
    expect(rows[0]).toEqual({ n: 1, p: PLATAFORMA_AGENTE_BIOMETRICO });
  });

  it("sigue rechazando plataformas fuera de 0-4", async () => {
    await expect(
      pool.query(
        "INSERT INTO equipos_acceso (usuario_id, equipo_hash, nombre, plataforma) VALUES ($1, $2, 'x', 5)",
        [usuarioId, `${hash}-5`],
      ),
    ).rejects.toThrow(/ck_equipos_acceso_plataforma/);
  });
});
