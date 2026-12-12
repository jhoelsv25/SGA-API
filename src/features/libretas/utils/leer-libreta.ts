import { execFile } from "node:child_process";
import { ServiceUnavailableException } from "@nestjs/common";
import { leerGraficaLibreta } from "./grafica-libreta";
import type { ContenidoLibreta, PaginaLibreta } from "../interfaces/contenido-libreta";

const MAX_PAGINAS = 12;
const entidades: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
};

function decodificar(texto: string): string {
  return texto.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi, (entidad, clave: string) => {
    if (!clave.startsWith("#")) return entidades[clave] ?? entidad;
    const hex = clave[1] === "x";
    const codigo = Number.parseInt(clave.slice(hex ? 2 : 1), hex ? 16 : 10);
    return codigo <= 0x10ffff ? String.fromCodePoint(codigo) : entidad;
  });
}

export function leerPosicionesSiagie(xml: string): ContenidoLibreta | null {
  const paginas: PaginaLibreta[] = [];
  const codigos = new Set<string>();
  for (const pagina of xml.matchAll(
    /<page width="([\d.]+)" height="([\d.]+)">([\s\S]*?)<\/page>/g,
  )) {
    const [, ancho, alto, cuerpo] = pagina;
    if (Number(ancho) <= 0 || Number(alto) <= 0 || Number(ancho) > 2000 || Number(alto) > 2000) {
      return null;
    }
    const palabras = Array.from(
      cuerpo.matchAll(
        /<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<\/word>/g,
      ),
      ([, x, y, derecha, abajo, texto]) => ({
        texto: decodificar(texto),
        x: Number(x),
        y: Number(y),
        ancho: Number(derecha) - Number(x),
        alto: Number(abajo) - Number(y),
      }),
    );
    if (palabras.length === 0) return null;
    paginas.push({ ancho: Number(ancho), alto: Number(alto), palabras });

    // Poppler puede separar la etiqueta y su valor en bloques distintos.
    for (const inicio of palabras.filter((palabra) => /^c[oó]digo$/i.test(palabra.texto))) {
      const linea = palabras
        .filter((palabra) => Math.abs(palabra.y - inicio.y) < 3 && palabra.x >= inicio.x)
        .sort((a, b) => a.x - b.x)
        .map((palabra) => palabra.texto)
        .join(" ");
      const codigo = linea.match(/^c[oó]digo del estudiante\s*:\s*(\d{3,20})\b/i)?.[1];
      if (codigo) codigos.add(codigo);
    }
  }

  const [codigoEstudiante] = codigos;
  if (codigos.size !== 1 || paginas.length === 0 || paginas.length > MAX_PAGINAS) return null;
  const texto = paginas
    .flatMap((pagina) => pagina.palabras.map((palabra) => palabra.texto))
    .join(" ");
  if (!/\b(?:bimestre|trimestre)s?\b/i.test(texto) || !/competencias/i.test(texto) || !/conclusi[oó]n/i.test(texto)) {
    return null;
  }
  return { codigoEstudiante, paginas };
}

let turnoExtraccion = Promise.resolve();

export async function leerLibreta(
  pdf: Buffer,
  incluirGrafica = false,
): Promise<ContenidoLibreta | null> {
  const anterior = turnoExtraccion;
  let continuar!: () => void;
  turnoExtraccion = new Promise<void>((resolver) => {
    continuar = resolver;
  });
  await anterior;
  try {
    const xml = await new Promise<string>((resolver, rechazar) => {
      const proceso = execFile(
        "pdftotext",
        [
          "-f",
          "1",
          "-l",
          String(MAX_PAGINAS + 1),
          "-enc",
          "UTF-8",
          "-bbox-layout",
          "-cropbox",
          "-",
          "-",
        ],
        { timeout: 8000, maxBuffer: 4 * 1024 * 1024, encoding: "utf8" },
        (error, salida) => {
          if (error?.code === "ENOENT") {
            rechazar(
              new ServiceUnavailableException("El lector de libretas SIAGIE no está disponible."),
            );
          } else {
            resolver(error ? "" : salida);
          }
        },
      );
      proceso.stdin?.on("error", () => undefined);
      proceso.stdin?.end(pdf);
    });
    const contenido = leerPosicionesSiagie(xml);
    return contenido && incluirGrafica ? await leerGraficaLibreta(pdf, contenido) : contenido;
  } finally {
    continuar();
  }
}
