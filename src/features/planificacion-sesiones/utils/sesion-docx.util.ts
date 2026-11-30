import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableBorders,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import { DOCUMENTO_SESION as M } from "../constants/sesion-documento.constants";
import { elementoDeLista, leer } from "./formato.util";
import {
  anchosListaCotejo,
  type DatosSesion,
  filasInformativas,
  filasListaCotejo,
  lineasDe,
  numeroSesion,
} from "./sesion-documento.util";

const FUENTE = "Arial";
const TAMANO = 19; // 9,5 pt en todo el documento, como el modelo del colegio
const MARGEN = 600; // ≈1,06 cm
const ANCHO_PAGINA = 11906 - 2 * MARGEN; // A4
const LINEAS_PARA_FIRMAR = 4;
const BORDE = { style: BorderStyle.SINGLE, size: 4, color: M.colores.borde };
const BORDES = { top: BORDE, bottom: BORDE, left: BORDE, right: BORDE };
const SIN_BORDE = { style: BorderStyle.NONE };
const SIN_BORDES = { top: SIN_BORDE, bottom: SIN_BORDE, left: SIN_BORDE, right: SIN_BORDE };

type Bloque = Paragraph | Table;

/** Los tramos con su negrita, cursiva y subrayado; cada línea después de la primera salta. */
const texto = (t: string, negrita = false, color?: string): TextRun[] =>
  leer(t).flatMap((linea, n) =>
    (linea.length > 0 ? linea : [{ t: "", b: false, i: false, u: false }]).map(
      (x, k) =>
        new TextRun({
          text: x.t,
          bold: negrita || x.b,
          italics: x.i,
          underline: x.u ? {} : undefined,
          break: n > 0 && k === 0 ? 1 : undefined,
          font: FUENTE,
          size: TAMANO,
          color,
        }),
    ),
  );
const parrafo = (t: string, negrita = false) => new Paragraph({ children: texto(t, negrita) });
const centrado = (t: string, negrita = false, color?: string) =>
  new Paragraph({ alignment: AlignmentType.CENTER, children: texto(t, negrita, color) });
const vinetas = (items: string[]) =>
  items.map(elementoDeLista).map((x) =>
    x.vineta
      ? new Paragraph({
          children: texto(x.texto),
          bullet: { level: 0 },
          indent: { left: 220, hanging: 180 }, // viñeta pegada al borde, sin desperdiciar la celda
        })
      : parrafo(x.texto),
  );
/** Separación mínima entre tablas: sin ella Word las une. */
const separador = () =>
  new Paragraph({ children: [new TextRun({ text: "", size: 4 })], spacing: { line: 120 } });

interface OpcionesCelda {
  fondo?: keyof Pick<typeof M.colores, "titulo" | "etiqueta">;
  columnas?: number;
}

/** Celda con borde; títulos, columnas y etiquetas van sombreados. `twips` es su ancho. */
function celda(hijos: Bloque[], twips: number, opciones: OpcionesCelda = {}): TableCell {
  return new TableCell({
    children: hijos.length > 0 ? hijos : [parrafo(M.vacio)],
    width: { size: twips, type: WidthType.DXA },
    columnSpan: opciones.columnas,
    borders: BORDES,
    margins: { top: 20, bottom: 20, left: 80, right: 80 },
    shading: opciones.fondo
      ? { type: ShadingType.CLEAR, fill: M.colores[opciones.fondo], color: "auto" }
      : undefined,
  });
}

interface OpcionesTabla {
  /** Título de la sección: fila sombreada que abarca toda la tabla. */
  titulo?: string;
  columnas?: readonly (string | Bloque[])[];
  ancho?: number;
  /** Columnas sombreadas como etiqueta en las filas de datos. */
  etiquetas?: readonly number[];
}

/** Tabla: `anchos` en porcentaje y cada fila con una lista de bloques por celda. */
function tabla(anchos: readonly number[], filas: Bloque[][][], o: OpcionesTabla = {}): Table {
  const total = o.ancho ?? ANCHO_PAGINA;
  const twips = anchos.map((a) => Math.round((total * a) / 100));
  const cabeceras: TableRow[] = [];
  if (o.titulo) {
    cabeceras.push(
      new TableRow({
        tableHeader: true,
        children: [
          celda([parrafo(o.titulo, true)], total, { fondo: "titulo", columnas: anchos.length }),
        ],
      }),
    );
  }
  if (o.columnas) {
    cabeceras.push(
      new TableRow({
        tableHeader: true,
        children: o.columnas.map((c, i) =>
          celda(typeof c === "string" ? [centrado(c, true)] : c, twips[i], { fondo: "etiqueta" }),
        ),
      }),
    );
  }
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: twips,
    layout: TableLayoutType.FIXED,
    rows: [
      ...cabeceras,
      ...filas.map(
        (f) =>
          new TableRow({
            cantSplit: false,
            children: f.map((c, i) =>
              celda(c, twips[i], { fondo: o.etiquetas?.includes(i) ? "etiqueta" : undefined }),
            ),
          }),
      ),
    ],
  });
}

const pares = (filas: [string, string, string, string][]) =>
  filas.map(([a, b, c, d]) => [[parrafo(a, true)], [parrafo(b)], [parrafo(c, true)], [parrafo(d)]]);

/** Actividades de un momento; el inicio cierra con el propósito y el desarrollo con el mapa visual. */
function actividades(d: DatosSesion, momento: string): Bloque[] {
  const hijos: Bloque[] = lineasDe(
    d.momentos.find((x) => x.momento === momento)?.actividades ?? null,
  ).map((l) => parrafo(l));
  if (momento === "inicio" && d.proposito) {
    hijos.push(
      new Paragraph({
        children: [...texto(M.momentos.etiquetaProposito, true), ...texto(d.proposito)],
      }),
    );
  }
  if (momento === "desarrollo" && d.mapaVisual.length > 0) {
    const ancho = Math.round((ANCHO_PAGINA * M.momentos.anchos[1]) / 100) - 180;
    const columnas = d.mapaVisual.length;
    hijos.push(
      separador(),
      tabla(
        Array<number>(columnas).fill(100 / columnas),
        [d.mapaVisual.map((c) => [centrado(c.concepto, true), centrado(c.definicion)])],
        {
          titulo: `${M.momentos.mapaVisual}${d.mapaVisualTitulo || M.momentos.mapaVisualTitulo}`,
          ancho,
        },
      ),
      // Word exige que la celda termine en un párrafo
      new Paragraph({}),
    );
  }
  return hijos;
}

function firmas(d: DatosSesion): Table {
  const nombres = [d.docente, d.coordinador ?? ""];
  const mitad = ANCHO_PAGINA / 2;
  return new Table({
    width: { size: ANCHO_PAGINA, type: WidthType.DXA },
    columnWidths: [mitad, mitad],
    layout: TableLayoutType.FIXED,
    // La tabla solo reparte las dos firmas: no debe verse ningún borde
    borders: TableBorders.NONE,
    rows: [
      new TableRow({
        cantSplit: true,
        children: M.firmas.roles.map(
          (rol, i) =>
            new TableCell({
              width: { size: mitad, type: WidthType.DXA },
              borders: SIN_BORDES,
              children: [
                // Espacio para firmar sobre la línea
                ...Array.from({ length: LINEAS_PARA_FIRMAR }, () => new Paragraph({})),
                centrado(M.firmas.linea),
                ...(nombres[i] ? [centrado(nombres[i])] : []),
                centrado(rol, true),
              ],
            }),
        ),
      }),
    ],
  });
}

/** Indicador de la lista de cotejo: el criterio y, debajo, su descripción. */
const indicador = (criterio: string, descripcion: string): Bloque[] => [
  centrado(criterio, true),
  ...(descripcion ? [centrado(descripcion, false, M.colores.detalle)] : []),
];

function anexos(d: DatosSesion): Bloque[] {
  const L = M.listaCotejo;
  return d.listasCotejo.flatMap((lista, n) => [
    new Paragraph({ pageBreakBefore: true }),
    tabla(L.anchos, pares(filasListaCotejo(d, lista.seccion)), {
      titulo: `${L.anexo} ${n + 1}: ${L.titulo}`,
      etiquetas: [0, 2],
    }),
    ...(d.finalidad
      ? [
          separador(),
          tabla(
            [L.anchos[0], 100 - L.anchos[0]],
            [[[parrafo(L.filas.finalidad, true)], lineasDe(d.finalidad).map((l) => parrafo(l))]],
            { etiquetas: [0] },
          ),
        ]
      : []),
    new Paragraph({
      children: texto(L.instrucciones),
      spacing: { before: 60, after: 60 },
    }),
    tabla(
      anchosListaCotejo(d.criterios.length),
      lista.estudiantes.map((nombre, i) => [
        [centrado(String(i + 1))],
        [parrafo(nombre)],
        ...d.criterios.map(() => [new Paragraph({})]),
      ]),
      {
        columnas: [
          ...L.columnas,
          ...d.criterios.map((c, i) => indicador(c, d.criteriosDescripcion[i] ?? "")),
        ],
      },
    ),
  ]);
}

/** Sesión de aprendizaje en Word (.docx) con el modelo del colegio (RF-024 V3, HU4). */
export async function generarSesionDocx(d: DatosSesion): Promise<Buffer> {
  const hijos: Bloque[] = [];
  if (d.borrador) hijos.push(parrafo(M.borrador, true));
  if (d.lema) hijos.push(centrado(`"${d.lema}"`, true));
  hijos.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: d.institucion,
          bold: true,
          underline: {},
          font: FUENTE,
          size: TAMANO,
          color: M.colores.institucion,
        }),
      ],
    }),
    centrado(`"${M.encabezado} ${numeroSesion(d.numero)}"`, true),
    separador(),
    tabla(M.datosInformativos.anchos, pares(filasInformativas(d)), {
      titulo: M.datosInformativos.titulo,
      etiquetas: [0, 2],
    }),
    separador(),
    tabla(M.tituloSesion.anchos, [[[parrafo(M.tituloSesion.titulo, true)], [parrafo(d.titulo)]]], {
      etiquetas: [0],
    }),
    separador(),
    tabla(
      M.propositos.anchos,
      d.competencias.map((c) => [
        [parrafo(c.competenciaTexto)],
        vinetas(c.capacidades),
        vinetas(c.desempenos.map((x) => x.texto)),
        [parrafo(c.campoTematico ?? M.vacio)],
      ]),
      { titulo: M.propositos.titulo, columnas: M.propositos.columnas },
    ),
    separador(),
    tabla(
      M.enfoques.anchos,
      d.enfoques.map((e) => [[parrafo(e.enfoque)], vinetas(e.valores), vinetas(e.acciones)]),
      { titulo: M.enfoques.titulo, columnas: M.enfoques.columnas },
    ),
    separador(),
    tabla(
      M.transversales.anchos,
      d.transversales.map((t) => [
        [parrafo(t.competencia)],
        vinetas(t.capacidades),
        [parrafo(t.actividad ?? M.vacio)],
      ]),
      { titulo: M.transversales.titulo, columnas: M.transversales.columnas },
    ),
    separador(),
    tabla(
      M.momentos.anchos,
      M.momentos.orden.map((m) => [
        [parrafo(M.momentos.nombres[m], true)],
        actividades(d, m),
        [centrado(`${d.momentos.find((x) => x.momento === m)?.minutos ?? 0} min`)],
      ]),
      { titulo: M.momentos.titulo, columnas: M.momentos.columnas },
    ),
    separador(),
    tabla(
      M.evaluacion.anchos,
      [
        [
          vinetas(d.criterios),
          vinetas(lineasDe(d.evidencia)),
          lineasDe(d.producto).map((l) => parrafo(l)),
          [parrafo(d.instrumento ?? M.vacio)],
        ],
      ],
      { titulo: M.evaluacion.titulo, columnas: M.evaluacion.columnas },
    ),
    separador(),
    tabla(M.acuerdos.anchos, [[vinetas(d.acuerdos)]], { titulo: M.acuerdos.titulo }),
    separador(),
    tabla(
      M.materiales.anchos,
      [[vinetas(d.materiales.recursos), vinetas(d.materiales.comunidad)]],
      { titulo: M.materiales.titulo, columnas: M.materiales.columnas },
    ),
    new Paragraph({ spacing: { before: 600 } }),
    firmas(d),
    ...anexos(d),
  );

  const documento = new Document({
    styles: { default: { document: { run: { font: FUENTE, size: TAMANO } } } },
    sections: [
      {
        properties: {
          page: { margin: { top: MARGEN, bottom: MARGEN, left: MARGEN, right: MARGEN } },
        },
        children: hijos,
      },
    ],
  });
  return await Packer.toBuffer(documento);
}
