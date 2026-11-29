import { topeDelPool } from "@/core/database/tope-pool";

const SESION = "postgresql://u:c@aws-0-us-east-2.pooler.supabase.com:5432/postgres";

describe("topeDelPool", () => {
  it("usa 10 con el pooler de sesión de Supabase", () => {
    expect(topeDelPool(SESION)).toBe(10);
    expect(topeDelPool(`${SESION}?sslmode=require`)).toBe(10);
  });

  it("usa 20 en el resto de bases", () => {
    expect(topeDelPool("postgresql://u:c@localhost:5432/sga")).toBe(20);
    expect(topeDelPool(SESION.replace(":5432", ":6543"))).toBe(20);
  });

  it("respeta DB_POOL_MAX y descarta valores no válidos", () => {
    expect(topeDelPool(SESION, "12")).toBe(12);
    expect(topeDelPool(SESION, "0")).toBe(10);
    expect(topeDelPool(SESION, "abc")).toBe(10);
  });
});
