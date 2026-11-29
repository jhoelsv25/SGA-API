import { tramoFueraDeFirmas } from "@/features/ausencias-docente/utils";

const sesion = (horaInicioReal: string | null, horaFinReal: string | null) => ({
  horaInicio: "08:30",
  horaFin: "10:00",
  horaInicioReal,
  horaFinReal,
});

describe("RF-012 V5: el tramo no se sale de lo firmado", () => {
  it("acepta un tramo entre el ingreso y la salida, incluidos los extremos", () => {
    expect(tramoFueraDeFirmas(sesion("08:45:00", "09:30:00"), "08:45", "09:30")).toBeNull();
  });

  it("rechaza un tramo anterior al ingreso firmado", () => {
    expect(tramoFueraDeFirmas(sesion("08:45:00", null), "08:35", "08:50")).toEqual({
      desde: "08:45",
      hasta: "10:00",
    });
  });

  it("rechaza un tramo posterior a la salida firmada", () => {
    expect(tramoFueraDeFirmas(sesion("08:28:00", "09:30:00"), "09:20", "09:40")).toEqual({
      desde: "08:30",
      hasta: "09:30",
    });
  });

  it("sin firmas vale el horario de la sesión", () => {
    expect(tramoFueraDeFirmas(sesion(null, null), "08:30", "10:00")).toBeNull();
  });
});
