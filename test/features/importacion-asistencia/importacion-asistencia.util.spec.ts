import { utils, write } from "xlsx";
import {
  analizarDia,
  depurarMarcas,
  ErrorLecturaExcel,
  leerAsistenciaExcel,
  totalizarTardanzas,
  type DiaAnalizado,
  type ReferenciaDia,
} from "@/features/importacion-asistencia";

const libro = (hojas: Record<string, unknown[][]>, tipo: "xls" | "xlsx"): Buffer => {
  const wb = utils.book_new();
  for (const [nombre, filas] of Object.entries(hojas)) {
    utils.book_append_sheet(wb, utils.aoa_to_sheet(filas), nombre);
  }
  return write(wb, { type: "buffer", bookType: tipo }) as Buffer;
};

const encabezado = [
  "Employee ID",
  "Name",
  "Department",
  ...Array.from({ length: 31 }, (_, i) => String(i + 1)),
];
const celdas = (porDia: Record<number, string>): string[] =>
  Array.from({ length: 31 }, (_, i) => porDia[i + 1] ?? "");

const hojaReloj = [
  ["Attendance Record"],
  [""],
  ["Create Time:2026/11/20 08:31:54"],
  ["Made Date:2026/10/01-2026/10/31"],
  encabezado,
  ["1", "DE LA CRUZ CCORA HUGO", "NSC 2025", ...celdas({ 1: "07:45\n16:53", 2: "08:06" })],
  ["DAVIDARROYO", "", "NSC 2025", ...celdas({ 5: "07:50 15:30 15:31" })],
  ["", "", ""],
];

describe("RF-022 V10: lector del Excel del reloj", () => {
  it.each(["xls", "xlsx"] as const)("lee la hoja «Attendance Record» en .%s", (tipo) => {
    const lectura = leerAsistenciaExcel(
      libro({ "Attendance Summary": [["x"]], "Attendance Record": hojaReloj }, tipo),
      "Attendance Record",
    );
    expect(lectura.periodoDesde).toBe("2026-10-01");
    expect(lectura.periodoHasta).toBe("2026-10-31");
    expect(lectura.empleados).toHaveLength(2);
    expect(lectura.empleados[0]).toMatchObject({
      codigo: "1",
      nombre: "DE LA CRUZ CCORA HUGO",
      marcas: { "2026-10-01": ["07:45", "16:53"], "2026-10-02": ["08:06"] },
    });
    expect(lectura.empleados[1]).toMatchObject({
      codigo: "DAVIDARROYO",
      nombre: "",
      marcas: { "2026-10-05": ["07:50", "15:30", "15:31"] },
    });
  });

  it("el nombre de la hoja no distingue mayúsculas ni espacios en los extremos", () => {
    const lectura = leerAsistenciaExcel(
      libro({ "Attendance Record": hojaReloj }, "xlsx"),
      " attendance record ",
    );
    expect(lectura.empleados).toHaveLength(2);
  });

  it("si no existe la hoja, falla y lista las hojas del archivo", () => {
    const archivo = libro({ "Attendance Summary": [["x"]], Otra: [["y"]] }, "xlsx");
    expect(() => leerAsistenciaExcel(archivo, "Attendance Record")).toThrow(
      "No se encontró la hoja «Attendance Record». Hojas del archivo: Attendance Summary, Otra.",
    );
  });

  it("falla si falta el periodo o si abarca más de un mes", () => {
    const sinPeriodo = hojaReloj.filter((f) => !String(f[0]).startsWith("Made Date"));
    expect(() =>
      leerAsistenciaExcel(libro({ "Attendance Record": sinPeriodo }, "xlsx"), "Attendance Record"),
    ).toThrow(ErrorLecturaExcel);
    const dosMeses = hojaReloj.map((f) =>
      String(f[0]).startsWith("Made Date") ? ["Made Date:2026/10/01-2026/11/30"] : f,
    );
    expect(() =>
      leerAsistenciaExcel(libro({ "Attendance Record": dosMeses }, "xlsx"), "Attendance Record"),
    ).toThrow("El archivo debe corresponder a un solo mes.");
  });

  it("rechaza un archivo que no es un Excel", () => {
    expect(() => leerAsistenciaExcel(Buffer.from("no es un excel"), "Attendance Record")).toThrow(
      ErrorLecturaExcel,
    );
  });
});

const clase = (entrada: string, salida = "13:00"): ReferenciaDia => ({
  entradaEsperada: entrada,
  salidaEsperada: salida,
  calculaTardanza: true,
});
const analizar = (marcas: string[], ref: ReferenciaDia, tolerancia = 0) =>
  analizarDia("2026-10-05", marcas, ref, tolerancia, 5);

describe("RF-022 V10: tardanza desde la primera sesión del día", () => {
  it("la tardanza es desde el inicio de su primera sesión, en minutos", () => {
    expect(analizar(["08:05", "15:00"], clase("08:05"))).toMatchObject({
      estado: "puntual",
      minutosTardanza: 0,
    });
    expect(analizar(["08:06", "15:00"], clase("08:05"))).toMatchObject({
      estado: "tardanza",
      minutosTardanza: 1,
    });
    expect(analizar(["11:01", "15:00"], clase("11:00", "15:00"))).toMatchObject({
      estado: "tardanza",
      minutosTardanza: 1,
    });
  });

  it("llegar antes de la hora es puntual", () => {
    expect(analizar(["07:40", "14:00"], clase("08:00"))).toMatchObject({
      estado: "puntual",
      minutosTardanza: 0,
    });
  });

  it("usa la primera y la última marca del día", () => {
    const dia = analizar(["12:34", "08:24", "08:28", "08:29", "15:38"], clase("08:00", "15:00"));
    expect(dia).toMatchObject({ entrada: "08:24", salida: "15:38", minutosTardanza: 24 });
  });

  it("con una sola marca decide por la hora: cercana a la entrada es entrada, a la salida es salida", () => {
    expect(analizar(["08:06"], clase("08:00", "15:00"))).toMatchObject({
      entrada: "08:06",
      salida: null,
    });
    expect(analizar(["15:27"], clase("08:00", "15:00"))).toMatchObject({
      entrada: null,
      salida: "15:27",
      estado: "sin_entrada",
    });
  });

  it("las marcas pegadas del mismo dedo no cuentan como salida", () => {
    expect(depurarMarcas(["08:02", "08:03", "15:30"], 5)).toEqual(["08:02", "15:30"]);
    const dia = analizar(["08:02", "08:03"], clase("08:00", "15:00"));
    expect(dia).toMatchObject({ entrada: "08:02", salida: null, minutosTardanza: 2 });
  });

  it("sin clases ese día se ven las marcas, pero no hay tardanza", () => {
    const sinClases: ReferenciaDia = {
      entradaEsperada: null,
      salidaEsperada: null,
      calculaTardanza: false,
    };
    expect(analizar(["09:35", "14:16"], sinClases)).toMatchObject({
      estado: "sin_referencia",
      minutosTardanza: 0,
    });
  });

  it("sin marcas no hay estado de puntualidad", () => {
    expect(analizar([], clase("08:00"))).toMatchObject({ estado: "sin_marcas", entrada: null });
  });

  it("la tolerancia de la variable se respeta, y el retraso cuenta completo al pasarla", () => {
    expect(analizar(["08:04"], clase("08:00"), 5)).toMatchObject({ estado: "puntual" });
    expect(analizar(["08:06"], clase("08:00"), 5)).toMatchObject({
      estado: "tardanza",
      minutosTardanza: 6,
    });
  });
});

const tarde = (dia: number, minutos: number): DiaAnalizado => ({
  fecha: `2026-10-${String(dia).padStart(2, "0")}`,
  marcas: [],
  entrada: "08:00",
  salida: null,
  entradaEsperada: "08:00",
  salidaEsperada: "15:00",
  minutosTardanza: minutos,
  estado: "tardanza",
});

describe("RF-022 V10: descuento del mes", () => {
  it("una sola tardanza en el mes: solo sus minutos", () => {
    expect(totalizarTardanzas([tarde(5, 12)], 3)).toEqual({
      tardanzas: 1,
      minutosTotales: 12,
      diasDescuento: 0,
      tardanzasSueltas: 1,
      minutosSueltas: 12,
    });
  });

  it("siete tardanzas: 2 días de descuento y la sobrante por sus minutos", () => {
    const dias = [1, 2, 5, 6, 7, 8, 9].map((d, i) => tarde(d, 10 + i));
    expect(totalizarTardanzas(dias, 3)).toEqual({
      tardanzas: 7,
      minutosTotales: 10 + 11 + 12 + 13 + 14 + 15 + 16,
      diasDescuento: 2,
      tardanzasSueltas: 1,
      minutosSueltas: 16,
    });
  });

  it("tres tardanzas exactas son un día y ninguna suelta; sin tardanzas todo es cero", () => {
    expect(totalizarTardanzas([tarde(1, 5), tarde(2, 6), tarde(3, 7)], 3)).toMatchObject({
      diasDescuento: 1,
      tardanzasSueltas: 0,
      minutosSueltas: 0,
    });
    expect(totalizarTardanzas([], 3)).toMatchObject({
      tardanzas: 0,
      diasDescuento: 0,
      minutosTotales: 0,
    });
  });

  it("con la regla desactivada (0) todo se descuenta por minutos", () => {
    expect(totalizarTardanzas([tarde(1, 5), tarde(2, 6), tarde(3, 7)], 0)).toMatchObject({
      diasDescuento: 0,
      tardanzasSueltas: 3,
      minutosSueltas: 18,
    });
  });
});

describe("RF-022 V10: formato de la hora esperada", () => {
  it("se muestra como HH:mm aunque el horario venga con segundos", () => {
    const dia = analizarDia("2026-10-05", ["08:06"], clase("08:00:00", "13:00:00"), 0, 5);
    expect(dia).toMatchObject({
      entradaEsperada: "08:00",
      salidaEsperada: "13:00",
      minutosTardanza: 6,
    });
  });
});
