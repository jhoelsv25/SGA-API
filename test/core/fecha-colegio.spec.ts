import { fechaDelColegioDesdeUtc } from "@/common/utils/date.util";

describe("fechaDelColegioDesdeUtc (OBS-19)", () => {
  it("pasa a la fecha de Lima un valor guardado en UTC, con o sin zona", () => {
    expect(fechaDelColegioDesdeUtc("2026-11-29 03:30:00")).toBe("28/11/2026");
    expect(fechaDelColegioDesdeUtc("2026-11-29T03:30:00.000Z")).toBe("28/11/2026");
    expect(fechaDelColegioDesdeUtc("2026-11-28 15:00:00")).toBe("28/11/2026");
  });
});
