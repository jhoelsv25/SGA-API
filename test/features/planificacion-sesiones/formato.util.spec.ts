import {
  elementoDeLista,
  leer,
  textoPlano,
  tieneFormato,
} from "../../../src/features/planificacion-sesiones/utils/formato.util";
import { separarVinetas } from "../../../src/features/planificacion-sesiones/utils/vinetas.util";

describe("formato del texto de la sesión", () => {
  it("lee negrita, cursiva y subrayado, también combinados", () => {
    expect(leer("uno [b]dos [i]tres[/i][/b] [u]cuatro[/u]")).toEqual([
      [
        { t: "uno ", b: false, i: false, u: false },
        { t: "dos ", b: true, i: false, u: false },
        { t: "tres", b: true, i: true, u: false },
        { t: " ", b: false, i: false, u: false },
        { t: "cuatro", b: false, i: false, u: true },
      ],
    ]);
  });

  it("deja como texto las marcas sueltas", () => {
    expect(textoPlano("el vector [i] y [/b]")).toBe("el vector [i] y [/b]");
    expect(tieneFormato("el vector [i]")).toBe(false);
  });

  it("separa viñetas sin romper el formato", () => {
    expect(separarVinetas(["[b]• uno • dos[/b]\ntres"])).toEqual([
      "[b]uno[/b]",
      "[b]dos[/b]",
      "tres",
    ]);
  });

  it("no marca dos veces lo que ya trae viñeta o número", () => {
    expect(elementoDeLista("• [b]uno[/b]")).toEqual({ texto: "[b]uno[/b]", vineta: true });
    expect(elementoDeLista("1. dos")).toEqual({ texto: "1. dos", vineta: false });
    expect(elementoDeLista("tres")).toEqual({ texto: "tres", vineta: true });
  });
});
