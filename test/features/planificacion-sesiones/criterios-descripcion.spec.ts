import { criteriosConDescripcion } from "@/features/planificacion-sesiones/utils";

describe("RF-024 V3: criterios y su descripción", () => {
  it("al quitar un criterio vacío descarta su descripción y no desordena las demás", () => {
    expect(criteriosConDescripcion([" A ", "  ", "C"], ["da", "huérfana", " dc "])).toEqual({
      criterios: ["A", "C"],
      criteriosDescripcion: ["da", "dc"],
    });
  });

  it("sin descripciones deja una vacía por criterio", () => {
    expect(criteriosConDescripcion(["A", "B"])).toEqual({
      criterios: ["A", "B"],
      criteriosDescripcion: ["", ""],
    });
  });
});
