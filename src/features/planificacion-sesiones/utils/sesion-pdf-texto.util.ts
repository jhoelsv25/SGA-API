import { leer, tieneFormato, type Tramo } from "./formato.util";

type Documento = PDFKit.PDFDocument;

export interface OpcionesTexto {
  width: number;
  /** Toda la celda en negrita (encabezados, momentos). */
  negrita: boolean;
  centrado?: boolean;
}

const FUENTES = {
  normal: "Helvetica",
  negrita: "Helvetica-Bold",
  cursiva: "Helvetica-Oblique",
  ambas: "Helvetica-BoldOblique",
} as const;

const fuenteDe = (x: Tramo, negrita: boolean) => {
  const b = negrita || x.b;
  if (b && x.i) return FUENTES.ambas;
  if (b) return FUENTES.negrita;
  return x.i ? FUENTES.cursiva : FUENTES.normal;
};

interface Trozo extends Tramo {
  ancho: number;
}

/**
 * Reparte el texto con formato en renglones. Se compone a mano porque el texto continuado de
 * pdfkit no centra ni mide bien cuando cambia la letra dentro de un renglón.
 */
function componer(doc: Documento, texto: string, o: OpcionesTexto): Trozo[][] {
  const medido = (x: Tramo, t: string): Trozo => ({
    ...x,
    t,
    ancho: doc.font(fuenteDe(x, o.negrita)).widthOfString(t),
  });
  const total = (trozos: Trozo[]) => trozos.reduce((s, x) => s + x.ancho, 0);

  return leer(texto).flatMap((linea) => {
    // Una palabra puede juntar tramos distintos: se corta solo en los espacios
    const palabras: { espacio: boolean; trozos: Trozo[] }[] = [];
    for (const tramo of linea) {
      for (const parte of tramo.t.match(/\s+|\S+/g) ?? []) {
        const espacio = !parte.trim();
        const previa = palabras.at(-1);
        if (previa && previa.espacio === espacio) previa.trozos.push(medido(tramo, parte));
        else palabras.push({ espacio, trozos: [medido(tramo, parte)] });
      }
    }

    const renglones: Trozo[][] = [[]];
    let usado = 0;
    const nuevoRenglon = () => {
      renglones.push([]);
      usado = 0;
    };
    const agregar = (trozo: Trozo) => {
      renglones[renglones.length - 1].push(trozo);
      usado += trozo.ancho;
    };
    for (const { espacio, trozos } of palabras) {
      const ancho = total(trozos);
      if (espacio) {
        trozos.forEach(agregar);
        continue;
      }
      if (usado > 0 && usado + ancho > o.width) nuevoRenglon();
      if (ancho <= o.width) {
        trozos.forEach(agregar);
        continue;
      }
      // Palabra más ancha que la celda: se parte por letras
      for (const trozo of trozos) {
        for (const letra of trozo.t) {
          const uno = medido(trozo, letra);
          if (usado > 0 && usado + uno.ancho > o.width) nuevoRenglon();
          agregar(uno);
        }
      }
    }
    return renglones;
  });
}

const altoDeRenglon = (doc: Documento) => doc.font(FUENTES.normal).currentLineHeight(true);

export function altoDeTexto(doc: Documento, texto: string, o: OpcionesTexto): number {
  if (!tieneFormato(texto)) {
    doc.font(o.negrita ? FUENTES.negrita : FUENTES.normal);
    return doc.heightOfString(texto || " ", { width: o.width });
  }
  return componer(doc, texto, o).length * altoDeRenglon(doc);
}

/** Escribe el texto desde (`x`, `y`) y deja `doc.y` debajo de él. */
export function escribirTexto(
  doc: Documento,
  texto: string,
  x: number,
  y: number,
  o: OpcionesTexto,
) {
  if (!tieneFormato(texto)) {
    doc
      .font(o.negrita ? FUENTES.negrita : FUENTES.normal)
      .text(texto, x, y, { width: o.width, align: o.centrado ? "center" : "left" });
    return;
  }
  const renglones = componer(doc, texto, o);
  const alto = altoDeRenglon(doc);
  renglones.forEach((renglon, n) => {
    // El espacio final no cuenta para centrar
    let fin = renglon.length;
    while (fin > 0 && !renglon[fin - 1].t.trim()) fin--;
    const visibles = renglon.slice(0, fin);
    const ancho = visibles.reduce((s, t) => s + t.ancho, 0);
    let cursor = x + (o.centrado ? Math.max(0, (o.width - ancho) / 2) : 0);
    for (const trozo of visibles) {
      doc
        .font(fuenteDe(trozo, o.negrita))
        .text(trozo.t, cursor, y + n * alto, { lineBreak: false, underline: trozo.u });
      cursor += trozo.ancho;
    }
  });
  doc.x = x;
  doc.y = y + renglones.length * alto;
}
