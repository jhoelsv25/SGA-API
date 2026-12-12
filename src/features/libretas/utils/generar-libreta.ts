import PDFDocument from "pdfkit";
import type { ContenidoLibreta } from "../interfaces/contenido-libreta";

export function generarLibreta(contenido: ContenidoLibreta): PDFKit.PDFDocument {
  const documento = new PDFDocument({
    autoFirstPage: false,
    info: { Title: "Libreta de calificaciones", Creator: "SGA" },
  });
  for (const pagina of contenido.paginas) {
    documento.addPage({ size: [pagina.ancho, pagina.alto], margin: 0 });
    if (pagina.graficaPng) {
      documento.image(Buffer.from(pagina.graficaPng, "base64"), 0, 0, {
        width: pagina.ancho,
        height: pagina.alto,
      });
    }
    for (const palabra of pagina.palabras) {
      if (palabra.ancho <= 0 || palabra.alto <= 0) continue;
      documento.font("Helvetica").fontSize(palabra.alto);
      const ancho = documento.widthOfString(palabra.texto);
      if (ancho === 0) continue;
      documento.save();
      documento.translate(palabra.x, palabra.y);
      documento.scale(palabra.ancho / ancho, 1, { origin: [0, 0] });
      documento.text(palabra.texto, 0, 0, { lineBreak: false, baseline: "top" });
      documento.restore();
    }
    documento
      .fontSize(6)
      .text("Generado por SGA a partir del contenido SIAGIE", 12, pagina.alto - 12, {
        lineBreak: false,
      });
  }
  documento.end();
  return documento;
}
