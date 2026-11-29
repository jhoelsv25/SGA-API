import { esPosterior, isoDeInstanteUtc } from "@/common/utils/instante-utc.util";
import { aTarea } from "@/features/aula-virtual/repositories/aula-shared.helper";
import {
  puedenRevelarseRespuestas,
  validarPublicacionTarea,
} from "@/features/aula-virtual/utils/tarea-reglas.util";

/** Formato en que la base devuelve un `timestamp` sin zona: hora UTC (aquí, 14:59 en Lima). */
const LIMITE_EN_BASE = "2026-12-06 19:59:00";
/** Mismo día UTC que el límite, pero casi 8 horas antes (07:00 en Lima). */
const ANTES = "2026-12-06T12:00:00.000Z";
const DESPUES = "2026-12-06T20:00:00.000Z";

describe("RF-016: fecha límite de las tareas", () => {
  it("fija la zona UTC a un valor de la base y respeta la zona que ya traiga", () => {
    expect(isoDeInstanteUtc(LIMITE_EN_BASE)).toBe("2026-12-06T19:59:00.000Z");
    expect(isoDeInstanteUtc("2026-12-06T14:59:00-05:00")).toBe("2026-12-06T19:59:00.000Z");
    expect(isoDeInstanteUtc("2026-12-06T19:59:00.000Z")).toBe("2026-12-06T19:59:00.000Z");
  });

  it("no da por vencido un límite del mismo día que aún no llega", () => {
    expect(esPosterior(ANTES, LIMITE_EN_BASE)).toBe(false);
    expect(esPosterior(DESPUES, LIMITE_EN_BASE)).toBe(true);
  });

  it("permite publicar un borrador que vence más tarde ese mismo día", () => {
    const tarea = { tipo: "trabajo" as const, fechaLimite: LIMITE_EN_BASE };
    expect(validarPublicacionTarea(tarea, ANTES).valida).toBe(true);
    expect(validarPublicacionTarea(tarea, DESPUES).valida).toBe(false);
  });

  it.each(["despues_fecha_limite", "al_terminar_intentos"] as const)(
    "con «%s» no revela respuestas antes de la hora límite",
    (politica) => {
      expect(puedenRevelarseRespuestas(politica, 0, 1, LIMITE_EN_BASE, ANTES)).toBe(false);
      expect(puedenRevelarseRespuestas(politica, 0, 1, LIMITE_EN_BASE, DESPUES)).toBe(true);
    },
  );

  it("la tarea sale del repositorio con la zona horaria indicada", () => {
    const tarea = aTarea({ fechaLimite: LIMITE_EN_BASE, publicadaEn: "2026-11-28 13:55:39" });
    expect(tarea.fechaLimite).toBe("2026-12-06T19:59:00.000Z");
    expect(tarea.publicadaEn).toBe("2026-11-28T13:55:39.000Z");
  });
});
