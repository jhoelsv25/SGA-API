import {
  diaSemanaIso,
  duracionBloqueMin,
  faltantesParaLista,
  hayMomentosRepetidos,
  lunesDe,
  sumarDiasFecha,
  MENSAJES_PLANIFICACION,
} from "@/features/planificacion-sesiones";

const momentos = (i: number, d: number, c: number) => [
  { momento: "inicio" as const, actividades: "Motivación", minutos: i },
  { momento: "desarrollo" as const, actividades: "Práctica", minutos: d },
  { momento: "cierre" as const, actividades: "Metacognición", minutos: c },
];

describe("RF-024 V1: reglas de la planificación", () => {
  it("duración del bloque en minutos", () => {
    expect(duracionBloqueMin("08:00:00", "09:30:00")).toBe(90);
  });

  it("calcula el día ISO, el lunes y suma días", () => {
    expect(diaSemanaIso("2027-03-14")).toBe(7); // domingo
    expect(diaSemanaIso("2027-03-15")).toBe(1); // lunes
    expect(lunesDe("2027-03-18")).toBe("2027-03-15");
    expect(lunesDe("2027-03-14")).toBe("2027-03-08");
    expect(sumarDiasFecha("2027-03-15", 4)).toBe("2027-03-19");
  });

  it("2026-12-12: basta el tema para publicar; el documento completo es opcional", () => {
    expect(faltantesParaLista({ titulo: "La Independencia del Perú" })).toEqual([]);
    expect(faltantesParaLista({ titulo: "  " })).toEqual([MENSAJES_PLANIFICACION.FALTA_TEMA]);
    expect(faltantesParaLista({ titulo: null })).toEqual([MENSAJES_PLANIFICACION.FALTA_TEMA]);
  });

  it("detecta momentos repetidos", () => {
    expect(hayMomentosRepetidos([{ momento: "inicio" }, { momento: "inicio" }])).toBe(true);
    expect(hayMomentosRepetidos(momentos(1, 1, 1))).toBe(false);
  });
});
