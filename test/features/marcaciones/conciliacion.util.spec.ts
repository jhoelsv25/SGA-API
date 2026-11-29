import {
  OBSERVACIONES_CONCILIACION as O,
  observacionesDelDia,
} from "@/features/marcaciones/conciliacion/conciliacion.util";

const base = {
  esDiaPasado: true,
  tieneEntrada: true,
  tieneSalida: true,
  estadosReloj: [] as string[],
  sesiones: [] as { estado: string; horaIngreso: string | null }[],
};
const firmada = { estado: "cumplida", horaIngreso: "08:00:00" };
const sinFirma = { estado: "no_cumplida", horaIngreso: null };

describe("RF-022 V6: conciliación de las tres formas de marcar", () => {
  it("un día completo no tiene observaciones", () => {
    expect(
      observacionesDelDia({ ...base, estadosReloj: ["procesada"], sesiones: [firmada] }),
    ).toEqual([]);
  });

  it("avisa de marcas del reloj o firmas sin entrada", () => {
    expect(
      observacionesDelDia({
        ...base,
        tieneEntrada: false,
        tieneSalida: false,
        estadosReloj: ["pendiente"],
        sesiones: [firmada],
      }),
    ).toEqual([O.RELOJ_PENDIENTE, O.RELOJ_SIN_ASISTENCIA, O.CLASE_SIN_ASISTENCIA]);
  });

  it("avisa de salida faltante y de clases sin firma", () => {
    expect(observacionesDelDia({ ...base, tieneSalida: false, sesiones: [sinFirma] })).toEqual([
      O.SIN_SALIDA,
      O.ASISTIO_SIN_FIRMAR,
    ]);
  });

  it("hoy no reclama la salida", () => {
    expect(observacionesDelDia({ ...base, esDiaPasado: false, tieneSalida: false })).toEqual([]);
  });
});
