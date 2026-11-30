import {
  separarCriterios,
  separarVinetas,
} from "../../../src/features/planificacion-sesiones/utils/vinetas.util";

describe("separar viñetas", () => {
  it("pone cada elemento por separado", () => {
    expect(separarVinetas(["• Levantar la mano. • Escuchar.\nRespetar"])).toEqual([
      "Levantar la mano.",
      "Escuchar.",
      "Respetar",
    ]);
  });

  it("conserva el orden de las descripciones de los criterios", () => {
    expect(separarCriterios(["A • B", "C"], ["uno", "dos"])).toEqual({
      criterios: ["A", "B", "C"],
      criteriosDescripcion: ["uno", "", "dos"],
    });
  });
});
