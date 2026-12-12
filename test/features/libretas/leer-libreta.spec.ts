import { leerPosicionesSiagie } from "@/features/libretas/utils/leer-libreta";

function palabra(texto: string, x: number, y: number) {
  return `<word xMin="${x}" yMin="${y}" xMax="${x + 10}" yMax="${y + 9}">${texto}</word>`;
}

const cabecera = [
  palabra("Código", 10, 10),
  palabra("del", 45, 10),
  palabra("estudiante:", 65, 10),
  palabra("00001234", 165, 11),
];
const tabla = [
  palabra("Competencias", 50, 25),
  palabra("Bimestre", 120, 25),
  palabra("Conclusión", 155, 25),
  palabra("AD", 120, 45),
  palabra("Escribe &amp; revisa", 155, 45),
];
const pagina = (palabras: string[]) =>
  `<page width="842.000000" height="595.000000">${palabras.join("")}</page>`;

describe("Lectura del texto de una libreta SIAGIE", () => {
  it("conserva ceros del código, coordenadas y páginas", () => {
    const contenido = leerPosicionesSiagie(pagina([...cabecera, ...tabla]) + pagina(tabla));
    expect(contenido?.codigoEstudiante).toBe("00001234");
    expect(contenido?.paginas).toHaveLength(2);
    expect(contenido?.paginas[1].palabras.at(-1)).toEqual({
      texto: "Escribe & revisa",
      x: 155,
      y: 45,
      ancho: 10,
      alto: 9,
    });
  });

  it("lee la cabecera de una libreta trimestral", () => {
    const xml = pagina([...cabecera, ...tabla]).replace("Bimestre", "Trimestre");
    expect(leerPosicionesSiagie(xml)?.codigoEstudiante).toBe("00001234");
  });

  it("rechaza una mezcla de dos libretas y páginas sin texto", () => {
    const primero = pagina([...cabecera, ...tabla]);
    const otraCabecera = [...cabecera.slice(0, -1), palabra("9999", 165, 11)];
    expect(leerPosicionesSiagie(primero + pagina(otraCabecera))).toBeNull();
    expect(leerPosicionesSiagie(primero + pagina([]))).toBeNull();
  });
});
