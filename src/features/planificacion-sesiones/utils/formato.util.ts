/**
 * Formato básico del texto de la sesión (negrita, cursiva y subrayado). Se guarda como texto con
 * las marcas `[b]`, `[i]` y `[u]`, que se cierran en la misma línea; la web usa las mismas reglas
 * en su editor (`utils/formato.ts`).
 */
export interface Tramo {
  t: string;
  b: boolean;
  i: boolean;
  u: boolean;
}

export type Linea = Tramo[];

const MARCAS = ["b", "i", "u"] as const;
const ETIQUETA = /\[(\/?)([biu])\]/g;

/** Línea de lista: viñeta o número al empezar. */
export const PREFIJO_LISTA = /^(?:• |\d{1,3}\. )/;

const SIN_MARCAS = { b: false, i: false, u: false };

function leerLinea(linea: string): Linea {
  const etiquetas = [...linea.matchAll(ETIQUETA)];
  // Solo cuentan las que abren y cierran: un «[i]» suelto es texto
  const validas = new Set<number>();
  const abiertas: number[] = [];
  etiquetas.forEach((x, n) => {
    if (!x[1]) {
      abiertas.push(n);
      return;
    }
    for (let k = abiertas.length - 1; k >= 0; k--) {
      if (etiquetas[abiertas[k]][2] === x[2]) {
        validas.add(abiertas[k]).add(n);
        abiertas.splice(k, 1);
        return;
      }
    }
  });

  const tramos: Linea = [];
  const activas = { b: 0, i: 0, u: 0 };
  let desde = 0;
  const agregar = (hasta: number) => {
    if (hasta > desde) {
      tramos.push({
        t: linea.slice(desde, hasta),
        b: activas.b > 0,
        i: activas.i > 0,
        u: activas.u > 0,
      });
    }
  };
  etiquetas.forEach((x, n) => {
    if (!validas.has(n)) return;
    agregar(x.index);
    activas[x[2] as (typeof MARCAS)[number]] += x[1] ? -1 : 1;
    desde = x.index + x[0].length;
  });
  agregar(linea.length);
  return tramos;
}

export const leer = (texto: string): Linea[] => texto.replace(/\r/g, "").split("\n").map(leerLinea);

function unir(linea: Linea): Linea {
  const salida: Linea = [];
  for (const tramo of linea) {
    const previo = salida.at(-1);
    if (previo && MARCAS.every((m) => previo[m] === tramo[m])) previo.t += tramo.t;
    else salida.push({ ...tramo });
  }
  return salida;
}

export function escribir(lineas: Linea[]): string {
  return lineas
    .map((linea) =>
      unir(linea)
        .map((x) =>
          x.t.trim() ? MARCAS.reduceRight((s, m) => (x[m] ? `[${m}]${s}[/${m}]` : s), x.t) : x.t,
        )
        .join(""),
    )
    .join("\n");
}

const planoDeLinea = (linea: Linea) => linea.map((x) => x.t).join("");

/** El texto sin las marcas. */
export const textoPlano = (texto: string) => leer(texto).map(planoDeLinea).join("\n");

/** Un elemento por carácter, con «\n» entre líneas: así se corta y pega sin romper las marcas. */
export const aCaracteres = (lineas: Linea[]): Tramo[] =>
  lineas.flatMap((linea, n) => [
    ...(n > 0 ? [{ t: "\n", ...SIN_MARCAS }] : []),
    ...linea.flatMap((x) => x.t.split("").map((t) => ({ ...x, t }))),
  ]);

export function deCaracteres(caracteres: Tramo[]): Linea[] {
  const lineas: Linea[] = [[]];
  for (const c of caracteres) {
    if (c.t === "\n") lineas.push([]);
    else lineas[lineas.length - 1].push(c);
  }
  return lineas.map(unir);
}

/** El texto trae alguna marca que cambia cómo se ve. */
export const tieneFormato = (texto: string) =>
  leer(texto).some((l) => l.some((x) => x.b || x.i || x.u));

const NUMERADO = /^\d{1,3}\. /;

/**
 * Elemento de una lista con viñetas: sin la que ya traiga escrita, y con `vineta` en falso si
 * empieza con número, para no marcarlo dos veces.
 */
export function elementoDeLista(texto: string): { texto: string; vineta: boolean } {
  const plano = textoPlano(texto);
  if (plano.startsWith("• ")) {
    return { texto: escribir(deCaracteres(aCaracteres(leer(texto)).slice(2))), vineta: true };
  }
  return { texto, vineta: !NUMERADO.test(plano) };
}
