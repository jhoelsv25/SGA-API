import { diaDelColegioDesdeUtc } from "@/common/utils/date.util";

describe("día del colegio de una fecha guardada en UTC", () => {
  it("de noche sigue siendo el mismo día en Lima", () => {
    expect(diaDelColegioDesdeUtc("2026-11-29 01:05:00")).toBe("2026-11-28");
    expect(diaDelColegioDesdeUtc("2026-11-29T01:05:00.000Z")).toBe("2026-11-28");
  });

  it("de día no cambia", () => {
    expect(diaDelColegioDesdeUtc("2026-11-28 15:00:00")).toBe("2026-11-28");
  });
});
