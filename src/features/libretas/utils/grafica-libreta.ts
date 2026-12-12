import { execFile } from "node:child_process";
import { crc32, deflateSync } from "node:zlib";
import { BadRequestException, ServiceUnavailableException } from "@nestjs/common";
import type { ContenidoLibreta, PaginaLibreta } from "../interfaces/contenido-libreta";

const MAX_LADO = 1000;
const MAX_BYTES_GRAFICA = 384 * 1024;

interface ImagenPpm {
  ancho: number;
  alto: number;
  rgb: Buffer;
}

function leerPaginaPpm(salida: Buffer, inicio: number): ImagenPpm | null {
  const cabecera = salida
    .toString("ascii", inicio, Math.min(inicio + 100, salida.length))
    .match(/^P6\s+(\d+)\s+(\d+)\s+255\r?\n/);
  if (!cabecera) return null;
  const [, anchoTexto, altoTexto] = cabecera;
  const ancho = Number(anchoTexto);
  const alto = Number(altoTexto);
  if (ancho < 1 || alto < 1 || ancho > MAX_LADO + 1 || alto > MAX_LADO + 1) return null;
  const comienzoRgb = inicio + cabecera[0].length;
  const fin = comienzoRgb + ancho * alto * 3;
  if (fin > salida.length) return null;
  return { ancho, alto, rgb: salida.subarray(comienzoRgb, fin) };
}

function limpiarTexto(imagen: ImagenPpm, pagina: PaginaLibreta): void {
  const { ancho, alto, rgb } = imagen;
  for (const palabra of pagina.palabras) {
    if (palabra.ancho <= 0 || palabra.alto <= 0) continue;
    const izquierda = Math.max(0, Math.floor((palabra.x * ancho) / pagina.ancho));
    const arriba = Math.max(0, Math.floor((palabra.y * alto) / pagina.alto));
    const derecha = Math.min(
      ancho,
      Math.ceil(((palabra.x + palabra.ancho) * ancho) / pagina.ancho),
    );
    const abajo = Math.min(alto, Math.ceil(((palabra.y + palabra.alto) * alto) / pagina.alto));
    if (izquierda >= derecha || arriba >= abajo) continue;

    // En los fondos blanco y gris de SIAGIE el color de la celda suele dominar su perímetro.
    const tonos = new Map<number, number>();
    for (let x = izquierda; x < derecha; x++) {
      for (const y of [arriba, abajo - 1]) {
        const posicion = (y * ancho + x) * 3;
        const gris = rgb[posicion];
        if (
          gris >= 110 &&
          Math.abs(gris - rgb[posicion + 1]) <= 5 &&
          Math.abs(gris - rgb[posicion + 2]) <= 5
        ) {
          tonos.set(gris, (tonos.get(gris) ?? 0) + 1);
        }
      }
    }
    const [gris] = [...tonos].sort(([a, totalA], [b, totalB]) => totalB - totalA || b - a)[0] ?? [
      255,
    ];
    for (let y = arriba; y < abajo; y++) {
      rgb.fill(gris, (y * ancho + izquierda) * 3, (y * ancho + derecha) * 3);
    }
  }
}

function bloquePng(tipo: string, datos: Buffer): Buffer {
  const bloque = Buffer.alloc(datos.length + 12);
  bloque.writeUInt32BE(datos.length, 0);
  bloque.write(tipo, 4, "ascii");
  datos.copy(bloque, 8);
  bloque.writeUInt32BE(crc32(bloque.subarray(4, 8 + datos.length)), 8 + datos.length);
  return bloque;
}

function codificarPng({ ancho, alto, rgb }: ImagenPpm): Buffer {
  const cabecera = Buffer.alloc(13);
  cabecera.writeUInt32BE(ancho, 0);
  cabecera.writeUInt32BE(alto, 4);
  cabecera[8] = 8;
  cabecera[9] = 2;
  const bytesFila = ancho * 3;
  const filas = Buffer.alloc((bytesFila + 1) * alto);
  for (let y = 0; y < alto; y++) {
    const origen = bytesFila * y;
    const destino = (bytesFila + 1) * y;
    filas[destino] = 1; // Filtro PNG Sub. Comprime bien las líneas y las áreas con color uniforme.
    for (let indice = 0; indice < bytesFila; indice++) {
      filas[destino + 1 + indice] =
        rgb[origen + indice] - (indice >= 3 ? rgb[origen + indice - 3] : 0);
    }
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    bloquePng("IHDR", cabecera),
    bloquePng("IDAT", deflateSync(filas, { level: 6 })),
    bloquePng("IEND", Buffer.alloc(0)),
  ]);
}

export function agregarGrafica(
  contenido: ContenidoLibreta,
  salida: Buffer,
): ContenidoLibreta | null {
  let inicio = 0;
  let total = 0;
  const paginas: PaginaLibreta[] = [];
  for (const pagina of contenido.paginas) {
    const imagen = leerPaginaPpm(salida, inicio);
    if (!imagen || Math.abs(imagen.ancho - (imagen.alto * pagina.ancho) / pagina.alto) > 4)
      return null;
    inicio = imagen.rgb.byteOffset - salida.byteOffset + imagen.rgb.length;
    limpiarTexto(imagen, pagina);
    const fondo = codificarPng(imagen);
    total += fondo.length;
    if (total > MAX_BYTES_GRAFICA) return null;
    paginas.push({ ...pagina, graficaPng: fondo.toString("base64") });
  }
  return inicio === salida.length ? { ...contenido, paginas } : null;
}

export async function leerGraficaLibreta(pdf: Buffer, contenido: ContenidoLibreta) {
  const salida = await new Promise<Buffer>((resolver, rechazar) => {
    const proceso = execFile(
      "pdftoppm",
      [
        "-cropbox",
        "-hide-annotations",
        "-f",
        "1",
        "-l",
        String(contenido.paginas.length),
        "-scale-to",
        String(MAX_LADO),
        "-",
      ],
      { encoding: "buffer", maxBuffer: 37 * 1024 * 1024, timeout: 12000 },
      (error, resultado) => {
        if (error?.code === "ENOENT") {
          rechazar(
            new ServiceUnavailableException(
              "El generador del formato de la libreta no está disponible.",
            ),
          );
        } else {
          resolver(error ? Buffer.alloc(0) : resultado);
        }
      },
    );
    proceso.stdin?.on("error", () => undefined);
    proceso.stdin?.end(pdf);
  });
  const decorada = agregarGrafica(contenido, salida);
  if (!decorada) {
    throw new BadRequestException(
      "No se pudo conservar el formato gráfico de la boleta del SIAGIE.",
    );
  }
  return decorada;
}
