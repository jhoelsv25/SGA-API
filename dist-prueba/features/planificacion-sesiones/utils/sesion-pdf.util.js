"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "generarSesionPdf", {
    enumerable: true,
    get: function() {
        return generarSesionPdf;
    }
});
const _pdfkit = /*#__PURE__*/ _interop_require_default(require("pdfkit"));
const _sesiondocumentoconstants = require("../constants/sesion-documento.constants");
const _formatoutil = require("./formato.util");
const _sesionpdftextoutil = require("./sesion-pdf-texto.util");
const _sesiondocumentoutil = require("./sesion-documento.util");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const MARGEN = 30;
const ANCHO = 535; // A4 menos márgenes
const ALTO_FIRMAS = 140; // espacio para firmar, las 3 líneas y el margen inferior
const PAD = 3;
const TAMANO = 8.5; // un solo tamaño de letra en todo el documento
const color = (nombre)=>`#${_sesiondocumentoconstants.DOCUMENTO_SESION.colores[nombre]}`;
async function generarSesionPdf(d) {
    return new Promise((resolve, reject)=>{
        const doc = new _pdfkit.default({
            size: "A4",
            margins: {
                top: MARGEN,
                bottom: MARGEN,
                left: MARGEN,
                right: MARGEN
            }
        });
        const partes = [];
        doc.on("data", (c)=>partes.push(c));
        doc.on("end", ()=>resolve(Buffer.concat(partes)));
        doc.on("error", reject);
        const puntos = (items)=>items.length > 0 ? items.map(_formatoutil.elementoDeLista).map((x)=>x.vineta ? `• ${x.texto}` : x.texto).join("\n") : _sesiondocumentoconstants.DOCUMENTO_SESION.vacio;
        const centrado = (t, opciones = {})=>doc.font("Helvetica-Bold").fontSize(TAMANO).fillColor(opciones.tinta ?? "#000000").text(t, MARGEN, doc.y, {
                width: ANCHO,
                align: "center",
                underline: opciones.subrayado
            }).fillColor("#000000");
        /** Tabla con bordes: `anchos` en porcentaje; salta de página sin partir la fila. */ const tabla = (anchos, filas, o = {})=>{
            const px = anchos.map((a)=>ANCHO * a / 100);
            const dibujar = (celdas, anchosFila, negrita, fondo, centrar)=>{
                doc.fontSize(TAMANO);
                const medir = (t, negritaCelda, width)=>(0, _sesionpdftextoutil.altoDeTexto)(doc, t, {
                        width,
                        negrita: negritaCelda
                    });
                const h = Math.max(...celdas.map((c, k)=>{
                    const width = anchosFila[k] - 2 * PAD;
                    if (typeof c === "string") return medir(c, negrita(k), width);
                    return medir(c.titulo, true, width) + (c.detalle ? medir(c.detalle, false, width) : 0);
                })) + 2 * PAD;
                if (doc.y + h > doc.page.height - MARGEN - 10) doc.addPage();
                const y = doc.y;
                let x = MARGEN;
                celdas.forEach((c, k)=>{
                    const relleno = fondo(k);
                    if (relleno) doc.rect(x, y, anchosFila[k], h).fillAndStroke(relleno, color("borde"));
                    else doc.rect(x, y, anchosFila[k], h).stroke(color("borde"));
                    const opciones = {
                        width: anchosFila[k] - 2 * PAD,
                        centrado: centrar
                    };
                    doc.fillColor("#000000");
                    (0, _sesionpdftextoutil.escribirTexto)(doc, typeof c === "string" ? c : c.titulo, x + PAD, y + PAD, {
                        ...opciones,
                        negrita: typeof c === "string" ? negrita(k) : true
                    });
                    if (typeof c !== "string" && c.detalle) {
                        doc.fillColor(color("detalle"));
                        (0, _sesionpdftextoutil.escribirTexto)(doc, c.detalle, x + PAD, doc.y, {
                            ...opciones,
                            negrita: false
                        });
                    }
                    x += anchosFila[k];
                });
                doc.x = MARGEN;
                doc.y = y + h;
            };
            // El título de una tabla no se queda solo al final de la página
            if (o.titulo && doc.y > doc.page.height - 140) doc.addPage();
            const esEtiqueta = (k)=>o.etiquetas?.includes(k) ?? false;
            if (o.titulo) dibujar([
                o.titulo
            ], [
                ANCHO
            ], ()=>true, ()=>color("titulo"), false);
            if (o.columnas) dibujar(o.columnas, px, ()=>true, ()=>color("etiqueta"), true);
            for (const f of filas)dibujar(f, px, (k)=>esEtiqueta(k) || (o.negritas?.includes(k) ?? false), (k)=>esEtiqueta(k) ? color("etiqueta") : null, false);
            if (!o.junta) doc.moveDown(0.25);
        };
        if (d.borrador) doc.font("Helvetica-Bold").fontSize(TAMANO).fillColor("#B91C1C").text(_sesiondocumentoconstants.DOCUMENTO_SESION.borrador, {
            align: "right"
        }).fillColor("#000000");
        if (d.lema) centrado(`"${d.lema}"`);
        centrado(d.institucion, {
            subrayado: true,
            tinta: color("institucion")
        });
        centrado(`"${_sesiondocumentoconstants.DOCUMENTO_SESION.encabezado} ${(0, _sesiondocumentoutil.numeroSesion)(d.numero)}"`);
        doc.moveDown(0.4);
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.datosInformativos.anchos, (0, _sesiondocumentoutil.filasInformativas)(d), {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.datosInformativos.titulo,
            etiquetas: [
                0,
                2
            ]
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.tituloSesion.anchos, [
            [
                _sesiondocumentoconstants.DOCUMENTO_SESION.tituloSesion.titulo,
                d.titulo
            ]
        ], {
            etiquetas: [
                0
            ]
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.propositos.anchos, d.competencias.map((c)=>[
                c.competenciaTexto,
                puntos(c.capacidades),
                puntos(c.desempenos.map((x)=>x.texto)),
                c.campoTematico ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio
            ]), {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.propositos.titulo,
            columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.propositos.columnas
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.enfoques.anchos, d.enfoques.map((e)=>[
                e.enfoque,
                puntos(e.valores),
                puntos(e.acciones)
            ]), {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.enfoques.titulo,
            columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.enfoques.columnas
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.transversales.anchos, d.transversales.map((t)=>[
                t.competencia,
                puntos(t.capacidades),
                t.actividad ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio
            ]), {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.transversales.titulo,
            columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.transversales.columnas
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.momentos.anchos, _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.orden.map((m)=>{
            const x = d.momentos.find((y)=>y.momento === m);
            const lineas = (0, _sesiondocumentoutil.lineasDe)(x?.actividades ?? null);
            if (m === "inicio" && d.proposito) lineas.push(`${_sesiondocumentoconstants.DOCUMENTO_SESION.momentos.etiquetaProposito}${d.proposito}`);
            if (m === "desarrollo" && d.mapaVisual.length > 0) {
                lineas.push("", `${_sesiondocumentoconstants.DOCUMENTO_SESION.momentos.mapaVisual}${d.mapaVisualTitulo || _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.mapaVisualTitulo}`, ...d.mapaVisual.map((c)=>`• ${c.concepto}: ${c.definicion}`));
            }
            return [
                _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.nombres[m],
                lineas.join("\n") || _sesiondocumentoconstants.DOCUMENTO_SESION.vacio,
                `${x?.minutos ?? 0} min`
            ];
        }), {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.titulo,
            columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.columnas,
            negritas: [
                0
            ]
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.evaluacion.anchos, [
            [
                puntos(d.criterios),
                puntos((0, _sesiondocumentoutil.lineasDe)(d.evidencia)),
                d.producto ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio,
                d.instrumento ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio
            ]
        ], {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.evaluacion.titulo,
            columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.evaluacion.columnas
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.acuerdos.anchos, [
            [
                puntos(d.acuerdos)
            ]
        ], {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.acuerdos.titulo
        });
        tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.materiales.anchos, [
            [
                puntos(d.materiales.recursos),
                puntos(d.materiales.comunidad)
            ]
        ], {
            titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.materiales.titulo,
            columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.materiales.columnas
        });
        // Las firmas y su espacio para firmar van siempre en la misma página
        if (doc.y > doc.page.height - ALTO_FIRMAS) doc.addPage();
        doc.moveDown(5);
        const y = doc.y;
        [
            d.docente,
            d.coordinador ?? ""
        ].forEach((nombre, i)=>{
            const x = MARGEN + i * ANCHO / 2;
            const opciones = {
                width: ANCHO / 2,
                align: "center"
            };
            doc.font("Helvetica").fontSize(TAMANO).text(_sesiondocumentoconstants.DOCUMENTO_SESION.firmas.linea, x, y, opciones);
            if (nombre) doc.text(nombre, x, doc.y, opciones);
            doc.font("Helvetica-Bold").text(_sesiondocumentoconstants.DOCUMENTO_SESION.firmas.roles[i], x, doc.y, opciones);
        });
        const L = _sesiondocumentoconstants.DOCUMENTO_SESION.listaCotejo;
        d.listasCotejo.forEach((lista, n)=>{
            doc.addPage();
            tabla(L.anchos, (0, _sesiondocumentoutil.filasListaCotejo)(d, lista.seccion), {
                titulo: `${L.anexo} ${n + 1}: ${L.titulo}`,
                etiquetas: [
                    0,
                    2
                ],
                junta: Boolean(d.finalidad)
            });
            if (d.finalidad) tabla([
                L.anchos[0],
                100 - L.anchos[0]
            ], [
                [
                    L.filas.finalidad,
                    d.finalidad
                ]
            ], {
                etiquetas: [
                    0
                ]
            });
            doc.font("Helvetica").fontSize(TAMANO).text(L.instrucciones, MARGEN, doc.y, {
                width: ANCHO
            });
            doc.moveDown(0.3);
            tabla((0, _sesiondocumentoutil.anchosListaCotejo)(d.criterios.length), lista.estudiantes.map((nombre, i)=>[
                    String(i + 1),
                    nombre,
                    ...d.criterios.map(()=>"")
                ]), {
                columnas: [
                    ...L.columnas,
                    ...d.criterios.map((c, i)=>({
                            titulo: c,
                            detalle: d.criteriosDescripcion[i] ?? ""
                        }))
                ]
            });
        });
        doc.end();
    });
}

//# sourceMappingURL=sesion-pdf.util.js.map