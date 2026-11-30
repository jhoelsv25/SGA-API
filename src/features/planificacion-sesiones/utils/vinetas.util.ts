import { aCaracteres, deCaracteres, escribir, leer, type Tramo } from "./formato.util";

function recortar(caracteres: Tramo[]): Tramo[] {
  let desde = 0;
  let hasta = caracteres.length;
  while (desde < hasta && !caracteres[desde].t.trim()) desde++;
  while (hasta > desde && !caracteres[hasta - 1].t.trim()) hasta--;
  return caracteres.slice(desde, hasta);
}

function separar(texto: string): string[] {
  return leer(texto).flatMap((linea) => {
    const partes: Tramo[][] = [[]];
    for (const c of aCaracteres([linea])) {
      if (c.t === "•") partes.push([]);
      else partes[partes.length - 1].push(c);
    }
    return partes
      .map(recortar)
      .filter((p) => p.length > 0)
      .map((p) => escribir(deCaracteres(p)));
  });
}

/** Separa los elementos que llegaron seguidos en un mismo texto («uno • dos»). */
export const separarVinetas = (items: readonly string[]): string[] => items.flatMap(separar);

/** Igual que `separarVinetas`; la descripción se queda con el primer criterio de su texto. */
export function separarCriterios(criterios: readonly string[], descripciones: readonly string[]) {
  const pares = criterios.flatMap((criterio, i) =>
    separarVinetas([criterio]).map((c, k) => ({ c, d: k === 0 ? (descripciones[i] ?? "") : "" })),
  );
  return { criterios: pares.map((x) => x.c), criteriosDescripcion: pares.map((x) => x.d) };
}
