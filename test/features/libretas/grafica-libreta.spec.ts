import { inflateSync } from "node:zlib";
import { agregarGrafica } from "@/features/libretas/utils/grafica-libreta";
import { generarLibreta } from "@/features/libretas/utils/generar-libreta";

const contenido = {
  codigoEstudiante: "00001234",
  paginas: [
    {
      ancho: 8,
      alto: 7,
      palabras: [{ texto: "NL", x: 2, y: 1, ancho: 4, alto: 4 }],
    },
  ],
};

function pixelesDeEjemplo(): Buffer {
  const ancho = 8;
  const rgb = Buffer.alloc(ancho * 7 * 3, 210);
  const pintar = (x: number, y: number, color: [number, number, number]) => {
    rgb.set(color, (y * ancho + x) * 3);
  };
  pintar(0, 0, [180, 30, 22]); // Escudo
  pintar(3, 2, [0, 0, 0]); // Texto extraído
  for (let x = 0; x < ancho; x++) pintar(x, 6, [0, 0, 0]); // Línea de tabla
  return Buffer.concat([Buffer.from("P6\n8 7\n255\n"), rgb]);
}

function canal(filas: Buffer, x: number, y: number, indice: number): number {
  const bytesFila = 8 * 3 + 1;
  let resultado = 0;
  for (let anterior = 0; anterior <= x; anterior++) {
    resultado += filas[y * bytesFila + 1 + anterior * 3 + indice];
  }
  return resultado % 256;
}

describe("Formato gráfico de las libretas", () => {
  it("conserva los colores, fondos y líneas al retirar el texto del fondo", async () => {
    const decorada = agregarGrafica(contenido, pixelesDeEjemplo());
    const fondo = decorada?.paginas[0].graficaPng;
    if (!decorada || !fondo) throw new Error("Se esperaba un fondo PNG");
    const png = Buffer.from(fondo, "base64");
    const tamanoDatos = png.readUInt32BE(33);
    const filas = inflateSync(png.subarray(41, 41 + tamanoDatos));

    expect([canal(filas, 0, 0, 0), canal(filas, 0, 0, 1)]).toEqual([180, 30]);
    expect(canal(filas, 3, 2, 0)).toBe(210);
    expect(canal(filas, 3, 6, 0)).toBe(0);

    const documento = generarLibreta(decorada);
    const partes: Buffer[] = [];
    for await (const parte of documento as AsyncIterable<Buffer>) partes.push(parte);
    expect(Buffer.concat(partes).toString("latin1")).toContain("/Subtype /Image");
  });

  it("verifica que las páginas de texto y las imágenes correspondan", () => {
    expect(agregarGrafica(contenido, Buffer.from("P6\n8 8\n255\n"))).toBeNull();
    expect(
      agregarGrafica(contenido, Buffer.concat([pixelesDeEjemplo(), pixelesDeEjemplo()])),
    ).toBeNull();
    expect(
      agregarGrafica(
        { ...contenido, paginas: [...contenido.paginas, ...contenido.paginas] },
        Buffer.concat([pixelesDeEjemplo(), pixelesDeEjemplo()]),
      )?.paginas,
    ).toHaveLength(2);
  });
});
