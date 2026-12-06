import {
  palabrasDeNombre,
  puntajeCoincidenciaNombre,
  UMBRAL_NO_COINCIDE,
} from "@/features/biometrico/utils/nombre-coincidencia.util";

describe("RF-022 V9: coincidencia de nombres del reloj y de la persona", () => {
  it("normaliza mayúsculas, tildes y signos, sin repetir palabras", () => {
    expect(palabrasDeNombre("  Muñoz-Pérez, José josé ")).toEqual(["MUNOZ", "PEREZ", "JOSE"]);
    expect(palabrasDeNombre(null)).toEqual([]);
  });

  it("el orden de las palabras no importa", () => {
    expect(puntajeCoincidenciaNombre("JUAN PEREZ", "Pérez Rojas, Juan Carlos")).toBe(1);
  });

  it("un nombre recortado del reloj coincide con el completo", () => {
    expect(puntajeCoincidenciaNombre("ROJAS L", "Rojas Díaz, Luis")).toBe(0.5);
  });

  it("nombres distintos dan puntaje bajo el umbral", () => {
    const p = puntajeCoincidenciaNombre("MARIA LOPEZ", "Rojas Díaz, Luis");
    expect(p).toBe(0);
    expect(p!).toBeLessThan(UMBRAL_NO_COINCIDE);
  });

  it("sin nombre en alguno de los dos lados no hay puntaje", () => {
    expect(puntajeCoincidenciaNombre("", "Rojas, Luis")).toBeNull();
    expect(puntajeCoincidenciaNombre("LUIS", undefined)).toBeNull();
  });
});
