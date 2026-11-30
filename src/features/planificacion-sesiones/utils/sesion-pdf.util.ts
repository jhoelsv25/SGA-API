import PDFDocument from "pdfkit";
import { DOCUMENTO_SESION as M } from "../constants/sesion-documento.constants";
import { elementoDeLista } from "./formato.util";
import { altoDeTexto, escribirTexto } from "./sesion-pdf-texto.util";
import {
  anchosListaCotejo,
  type DatosSesion,
  filasInformativas,
  filasListaCotejo,
  lineasDe,
  numeroSesion,
} from "./sesion-documento.util";

const MARGEN = 30;
const ANCHO = 535; // A4 menos márgenes
const ALTO_FIRMAS = 140; // espacio para firmar, las 3 líneas y el margen inferior
const PAD = 3;
const TAMANO = 8.5; // un solo tamaño de letra en todo el documento
const color = (nombre: keyof typeof M.colores) => `#${M.colores[nombre]}`;

/** Encabezado de columna con una descripción debajo, en letra normal. */
type Celda = string | { titulo: string; detalle: string };

/** Sesión de aprendizaje en PDF con el modelo del colegio (RF-024 V3, HU4). */
export async function generarSesionPdf(d: DatosSesion): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: MARGEN, bottom: MARGEN, left: MARGEN, right: MARGEN },
    });
    const partes: Buffer[] = [];
    doc.on("data", (c: Buffer) => partes.push(c));
    doc.on("end", () => resolve(Buffer.concat(partes)));
    doc.on("error", reject);

    const puntos = (items: string[]) =>
      items.length > 0
        ? items
            .map(elementoDeLista)
            .map((x) => (x.vineta ? `• ${x.texto}` : x.texto))
            .join("\n")
        : M.vacio;
    const centrado = (t: string, opciones: { subrayado?: boolean; tinta?: string } = {}) =>
      doc
        .font("Helvetica-Bold")
        .fontSize(TAMANO)
        .fillColor(opciones.tinta ?? "#000000")
        .text(t, MARGEN, doc.y, {
          width: ANCHO,
          align: "center",
          underline: opciones.subrayado,
        })
        .fillColor("#000000");

    interface OpcionesTabla {
      titulo?: string;
      columnas?: readonly Celda[];
      /** Columnas en negrita (momentos). */
      negritas?: number[];
      /** Columnas de etiqueta: en negrita y sombreadas. */
      etiquetas?: number[];
      /** La tabla siguiente va pegada. */
      junta?: boolean;
    }
    /** Tabla con bordes: `anchos` en porcentaje; salta de página sin partir la fila. */
    const tabla = (anchos: readonly number[], filas: string[][], o: OpcionesTabla = {}) => {
      const px = anchos.map((a) => (ANCHO * a) / 100);
      const dibujar = (
        celdas: readonly Celda[],
        anchosFila: number[],
        negrita: (k: number) => boolean,
        fondo: (k: number) => string | null,
        centrar: boolean,
      ) => {
        doc.fontSize(TAMANO);
        const medir = (t: string, negritaCelda: boolean, width: number) =>
          altoDeTexto(doc, t, { width, negrita: negritaCelda });
        const h =
          Math.max(
            ...celdas.map((c, k) => {
              const width = anchosFila[k] - 2 * PAD;
              if (typeof c === "string") return medir(c, negrita(k), width);
              return (
                medir(c.titulo, true, width) + (c.detalle ? medir(c.detalle, false, width) : 0)
              );
            }),
          ) +
          2 * PAD;
        if (doc.y + h > doc.page.height - MARGEN - 10) doc.addPage();
        const y = doc.y;
        let x = MARGEN;
        celdas.forEach((c, k) => {
          const relleno = fondo(k);
          if (relleno) doc.rect(x, y, anchosFila[k], h).fillAndStroke(relleno, color("borde"));
          else doc.rect(x, y, anchosFila[k], h).stroke(color("borde"));
          const opciones = { width: anchosFila[k] - 2 * PAD, centrado: centrar };
          doc.fillColor("#000000");
          escribirTexto(doc, typeof c === "string" ? c : c.titulo, x + PAD, y + PAD, {
            ...opciones,
            negrita: typeof c === "string" ? negrita(k) : true,
          });
          if (typeof c !== "string" && c.detalle) {
            doc.fillColor(color("detalle"));
            escribirTexto(doc, c.detalle, x + PAD, doc.y, { ...opciones, negrita: false });
          }
          x += anchosFila[k];
        });
        doc.x = MARGEN;
        doc.y = y + h;
      };
      // El título de una tabla no se queda solo al final de la página
      if (o.titulo && doc.y > doc.page.height - 140) doc.addPage();
      const esEtiqueta = (k: number) => o.etiquetas?.includes(k) ?? false;
      if (o.titulo)
        dibujar(
          [o.titulo],
          [ANCHO],
          () => true,
          () => color("titulo"),
          false,
        );
      if (o.columnas)
        dibujar(
          o.columnas,
          px,
          () => true,
          () => color("etiqueta"),
          true,
        );
      for (const f of filas)
        dibujar(
          f,
          px,
          (k) => esEtiqueta(k) || (o.negritas?.includes(k) ?? false),
          (k) => (esEtiqueta(k) ? color("etiqueta") : null),
          false,
        );
      if (!o.junta) doc.moveDown(0.25);
    };

    if (d.borrador)
      doc
        .font("Helvetica-Bold")
        .fontSize(TAMANO)
        .fillColor("#B91C1C")
        .text(M.borrador, { align: "right" })
        .fillColor("#000000");
    if (d.lema) centrado(`"${d.lema}"`);
    centrado(d.institucion, { subrayado: true, tinta: color("institucion") });
    centrado(`"${M.encabezado} ${numeroSesion(d.numero)}"`);
    doc.moveDown(0.4);

    tabla(M.datosInformativos.anchos, filasInformativas(d), {
      titulo: M.datosInformativos.titulo,
      etiquetas: [0, 2],
    });
    tabla(M.tituloSesion.anchos, [[M.tituloSesion.titulo, d.titulo]], { etiquetas: [0] });
    tabla(
      M.propositos.anchos,
      d.competencias.map((c) => [
        c.competenciaTexto,
        puntos(c.capacidades),
        puntos(c.desempenos.map((x) => x.texto)),
        c.campoTematico ?? M.vacio,
      ]),
      { titulo: M.propositos.titulo, columnas: M.propositos.columnas },
    );
    tabla(
      M.enfoques.anchos,
      d.enfoques.map((e) => [e.enfoque, puntos(e.valores), puntos(e.acciones)]),
      { titulo: M.enfoques.titulo, columnas: M.enfoques.columnas },
    );
    tabla(
      M.transversales.anchos,
      d.transversales.map((t) => [t.competencia, puntos(t.capacidades), t.actividad ?? M.vacio]),
      { titulo: M.transversales.titulo, columnas: M.transversales.columnas },
    );
    tabla(
      M.momentos.anchos,
      M.momentos.orden.map((m) => {
        const x = d.momentos.find((y) => y.momento === m);
        const lineas = lineasDe(x?.actividades ?? null);
        if (m === "inicio" && d.proposito)
          lineas.push(`${M.momentos.etiquetaProposito}${d.proposito}`);
        if (m === "desarrollo" && d.mapaVisual.length > 0) {
          lineas.push(
            "",
            `${M.momentos.mapaVisual}${d.mapaVisualTitulo || M.momentos.mapaVisualTitulo}`,
            ...d.mapaVisual.map((c) => `• ${c.concepto}: ${c.definicion}`),
          );
        }
        return [M.momentos.nombres[m], lineas.join("\n") || M.vacio, `${x?.minutos ?? 0} min`];
      }),
      { titulo: M.momentos.titulo, columnas: M.momentos.columnas, negritas: [0] },
    );
    tabla(
      M.evaluacion.anchos,
      [
        [
          puntos(d.criterios),
          puntos(lineasDe(d.evidencia)),
          d.producto ?? M.vacio,
          d.instrumento ?? M.vacio,
        ],
      ],
      { titulo: M.evaluacion.titulo, columnas: M.evaluacion.columnas },
    );
    tabla(M.acuerdos.anchos, [[puntos(d.acuerdos)]], { titulo: M.acuerdos.titulo });
    tabla(M.materiales.anchos, [[puntos(d.materiales.recursos), puntos(d.materiales.comunidad)]], {
      titulo: M.materiales.titulo,
      columnas: M.materiales.columnas,
    });

    // Las firmas y su espacio para firmar van siempre en la misma página
    if (doc.y > doc.page.height - ALTO_FIRMAS) doc.addPage();
    doc.moveDown(5);
    const y = doc.y;
    [d.docente, d.coordinador ?? ""].forEach((nombre, i) => {
      const x = MARGEN + (i * ANCHO) / 2;
      const opciones = { width: ANCHO / 2, align: "center" as const };
      doc.font("Helvetica").fontSize(TAMANO).text(M.firmas.linea, x, y, opciones);
      if (nombre) doc.text(nombre, x, doc.y, opciones);
      doc.font("Helvetica-Bold").text(M.firmas.roles[i], x, doc.y, opciones);
    });

    const L = M.listaCotejo;
    d.listasCotejo.forEach((lista, n) => {
      doc.addPage();
      tabla(L.anchos, filasListaCotejo(d, lista.seccion), {
        titulo: `${L.anexo} ${n + 1}: ${L.titulo}`,
        etiquetas: [0, 2],
        junta: Boolean(d.finalidad),
      });
      if (d.finalidad)
        tabla([L.anchos[0], 100 - L.anchos[0]], [[L.filas.finalidad, d.finalidad]], {
          etiquetas: [0],
        });
      doc.font("Helvetica").fontSize(TAMANO).text(L.instrucciones, MARGEN, doc.y, { width: ANCHO });
      doc.moveDown(0.3);
      tabla(
        anchosListaCotejo(d.criterios.length),
        lista.estudiantes.map((nombre, i) => [String(i + 1), nombre, ...d.criterios.map(() => "")]),
        {
          columnas: [
            ...L.columnas,
            ...d.criterios.map((c, i) => ({ titulo: c, detalle: d.criteriosDescripcion[i] ?? "" })),
          ],
        },
      );
    });
    doc.end();
  });
}
