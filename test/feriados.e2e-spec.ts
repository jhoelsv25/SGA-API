/**
 * E2E contra la base REAL del `.env` (Supabase de pruebas) del catálogo de feriados nacionales
 * (migraciones 0082 y 0083, pedido del 2026-12-12):
 *  - el catálogo trae los 16 feriados de cada año de 2026 a 2050;
 *  - el calendario los lee directo del catálogo, por fecha, sin depender del año escolar;
 *  - dar de baja un feriado lo saca del calendario sin borrarlo, y reactivarlo lo devuelve;
 *  - quitar un evento del calendario es una baja lógica: la fila queda en la base.
 *
 * Solo con `E2E_BD_REAL=si`. El feriado que se da de baja se reactiva al final; el evento de prueba
 * queda sembrado (dado de baja).
 *   E2E_BD_REAL=si npm run test:e2e -- feriados
 */
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { sql } from "drizzle-orm";
import { App } from "supertest/types";
import { AppModule } from "../src/app.module";
import { Database, DRIZZLE } from "../src/core/database";
import { CalendarioRepository } from "../src/features/calendario/repositories/calendario.repository";
import { FeriadosService } from "../src/features/feriados/feriados.service";

const describeSiHabilitado = process.env.E2E_BD_REAL === "si" ? describe : describe.skip;

describeSiHabilitado("Feriados nacionales con baja lógica (BD real)", () => {
  let app: INestApplication<App>;
  let db: Database;
  let feriados: FeriadosService;
  let calendario: CalendarioRepository;
  let adminId: string;
  let anio: { id: string; anio: number };

  beforeAll(async () => {
    const modulo = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = modulo.createNestApplication();
    await app.init();
    db = app.get<Database>(DRIZZLE);
    feriados = app.get(FeriadosService);
    calendario = app.get(CalendarioRepository);
    const usuarios = await db.execute<{ id: string }>(
      sql`SELECT id FROM usuarios WHERE nombre_usuario = 'admin' LIMIT 1`,
    );
    adminId = usuarios.rows[0].id;
    const anios = await db.execute<{ id: string; anio: number }>(
      sql`SELECT id, anio FROM anios_academicos WHERE estado <> 'cerrado' ORDER BY anio LIMIT 1`,
    );
    anio = anios.rows[0];
  });

  afterAll(async () => {
    await app?.close();
  });

  it("el catálogo trae 16 feriados por año de 2026 a 2050, con Semana Santa calculada", async () => {
    const conteo = await db.execute<{ anio: string; total: string }>(
      sql`SELECT EXTRACT(YEAR FROM fecha)::int AS anio, count(*) AS total
          FROM feriados GROUP BY 1 ORDER BY 1`,
    );
    expect(conteo.rows.map((f) => Number(f.anio))).toEqual(
      Array.from({ length: 25 }, (_, i) => 2026 + i),
    );
    for (const fila of conteo.rows) expect(Number(fila.total)).toBeGreaterThanOrEqual(16);
    const santos = (await feriados.listar(2027)).filter((f) => f.nombre.endsWith("Santo"));
    expect(santos.map((f) => f.fecha)).toEqual(["2027-03-25", "2027-03-26"]);
  });

  it("el calendario muestra los feriados del catálogo una sola vez, como nacionales", async () => {
    const eventos = await calendario.listarEnRango(
      anio.id,
      `${anio.anio}-07-01`,
      `${anio.anio}-07-31`,
    );
    const patrias = eventos.filter((e) => e.titulo === "Fiestas Patrias");
    expect(patrias.map((e) => e.fechaInicio)).toEqual([`${anio.anio}-07-28`, `${anio.anio}-07-29`]);
    expect(patrias.every((e) => e.nacional && e.suspendeClases)).toBe(true);
    expect(await calendario.suspendeClasesEn("2049-07-28")).toBe(true);
  });

  it("dar de baja un feriado lo saca del calendario sin borrarlo y reactivarlo lo devuelve", async () => {
    const navidad = (await feriados.listar(anio.anio)).find((f) => f.nombre === "Navidad");
    expect(navidad).toBeDefined();
    if (!navidad) return;
    const fecha = navidad.fecha;
    if (!navidad.vigente) await feriados.reactivar(navidad.id, adminId);
    expect(await calendario.suspendeClasesEn(fecha)).toBe(true);

    const deBaja = await feriados.darDeBaja(navidad.id, "Prueba E2E de baja lógica", adminId);
    expect(deBaja.vigente).toBe(false);
    expect(await calendario.suspendeClasesEn(fecha)).toBe(false);
    const sigue = await db.execute<{ n: string }>(
      sql`SELECT count(*) AS n FROM feriados WHERE id = ${navidad.id} AND NOT vigente`,
    );
    expect(Number(sigue.rows[0].n)).toBe(1);

    const vuelve = await feriados.reactivar(navidad.id, adminId);
    expect(vuelve.vigente).toBe(true);
    expect(await calendario.suspendeClasesEn(fecha)).toBe(true);
  });

  it("quitar un evento del calendario es baja lógica: la fila queda", async () => {
    const evento = await calendario.create({
      anioAcademicoId: anio.id,
      titulo: "E2E evento para baja lógica",
      descripcion: null,
      tipo: "actividad",
      fechaInicio: `${anio.anio}-12-27`,
      fechaFin: `${anio.anio}-12-27`,
      suspendeClases: false,
      personalLabora: false,
      creadoPorId: adminId,
    });
    await calendario.remove(evento.id, adminId, null);
    expect(await calendario.findById(evento.id)).toBeNull();
    const fila = await db.execute<{ dado_de_baja_en: string | null }>(
      sql`SELECT dado_de_baja_en FROM calendario_eventos WHERE id = ${evento.id}`,
    );
    expect(fila.rows).toHaveLength(1);
    expect(fila.rows[0].dado_de_baja_en).not.toBeNull();
  });
});
