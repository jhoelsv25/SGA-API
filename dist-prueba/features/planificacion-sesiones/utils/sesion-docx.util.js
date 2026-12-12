"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "generarSesionDocx", {
    enumerable: true,
    get: function() {
        return generarSesionDocx;
    }
});
const _docx = require("docx");
const _sesiondocumentoconstants = require("../constants/sesion-documento.constants");
const _formatoutil = require("./formato.util");
const _sesiondocumentoutil = require("./sesion-documento.util");
const FUENTE = "Arial";
const TAMANO = 19; // 9,5 pt en todo el documento, como el modelo del colegio
const MARGEN = 600; // ≈1,06 cm
const ANCHO_PAGINA = 11906 - 2 * MARGEN; // A4
const LINEAS_PARA_FIRMAR = 4;
const BORDE = {
    style: _docx.BorderStyle.SINGLE,
    size: 4,
    color: _sesiondocumentoconstants.DOCUMENTO_SESION.colores.borde
};
const BORDES = {
    top: BORDE,
    bottom: BORDE,
    left: BORDE,
    right: BORDE
};
const SIN_BORDE = {
    style: _docx.BorderStyle.NONE
};
const SIN_BORDES = {
    top: SIN_BORDE,
    bottom: SIN_BORDE,
    left: SIN_BORDE,
    right: SIN_BORDE
};
/** Los tramos con su negrita, cursiva y subrayado; cada línea después de la primera salta. */ const texto = (t, negrita = false, color)=>(0, _formatoutil.leer)(t).flatMap((linea, n)=>(linea.length > 0 ? linea : [
            {
                t: "",
                b: false,
                i: false,
                u: false
            }
        ]).map((x, k)=>new _docx.TextRun({
                text: x.t,
                bold: negrita || x.b,
                italics: x.i,
                underline: x.u ? {} : undefined,
                break: n > 0 && k === 0 ? 1 : undefined,
                font: FUENTE,
                size: TAMANO,
                color
            })));
const parrafo = (t, negrita = false)=>new _docx.Paragraph({
        children: texto(t, negrita)
    });
const centrado = (t, negrita = false, color)=>new _docx.Paragraph({
        alignment: _docx.AlignmentType.CENTER,
        children: texto(t, negrita, color)
    });
const vinetas = (items)=>items.map(_formatoutil.elementoDeLista).map((x)=>x.vineta ? new _docx.Paragraph({
            children: texto(x.texto),
            bullet: {
                level: 0
            },
            indent: {
                left: 220,
                hanging: 180
            }
        }) : parrafo(x.texto));
/** Separación mínima entre tablas: sin ella Word las une. */ const separador = ()=>new _docx.Paragraph({
        children: [
            new _docx.TextRun({
                text: "",
                size: 4
            })
        ],
        spacing: {
            line: 120
        }
    });
/** Celda con borde; títulos, columnas y etiquetas van sombreados. `twips` es su ancho. */ function celda(hijos, twips, opciones = {}) {
    return new _docx.TableCell({
        children: hijos.length > 0 ? hijos : [
            parrafo(_sesiondocumentoconstants.DOCUMENTO_SESION.vacio)
        ],
        width: {
            size: twips,
            type: _docx.WidthType.DXA
        },
        columnSpan: opciones.columnas,
        borders: BORDES,
        margins: {
            top: 20,
            bottom: 20,
            left: 80,
            right: 80
        },
        shading: opciones.fondo ? {
            type: _docx.ShadingType.CLEAR,
            fill: _sesiondocumentoconstants.DOCUMENTO_SESION.colores[opciones.fondo],
            color: "auto"
        } : undefined
    });
}
/** Tabla: `anchos` en porcentaje y cada fila con una lista de bloques por celda. */ function tabla(anchos, filas, o = {}) {
    const total = o.ancho ?? ANCHO_PAGINA;
    const twips = anchos.map((a)=>Math.round(total * a / 100));
    const cabeceras = [];
    if (o.titulo) {
        cabeceras.push(new _docx.TableRow({
            tableHeader: true,
            children: [
                celda([
                    parrafo(o.titulo, true)
                ], total, {
                    fondo: "titulo",
                    columnas: anchos.length
                })
            ]
        }));
    }
    if (o.columnas) {
        cabeceras.push(new _docx.TableRow({
            tableHeader: true,
            children: o.columnas.map((c, i)=>celda(typeof c === "string" ? [
                    centrado(c, true)
                ] : c, twips[i], {
                    fondo: "etiqueta"
                }))
        }));
    }
    return new _docx.Table({
        width: {
            size: total,
            type: _docx.WidthType.DXA
        },
        columnWidths: twips,
        layout: _docx.TableLayoutType.FIXED,
        rows: [
            ...cabeceras,
            ...filas.map((f)=>new _docx.TableRow({
                    cantSplit: false,
                    children: f.map((c, i)=>celda(c, twips[i], {
                            fondo: o.etiquetas?.includes(i) ? "etiqueta" : undefined
                        }))
                }))
        ]
    });
}
const pares = (filas)=>filas.map(([a, b, c, d])=>[
            [
                parrafo(a, true)
            ],
            [
                parrafo(b)
            ],
            [
                parrafo(c, true)
            ],
            [
                parrafo(d)
            ]
        ]);
/** Actividades de un momento; el inicio cierra con el propósito y el desarrollo con el mapa visual. */ function actividades(d, momento) {
    const hijos = (0, _sesiondocumentoutil.lineasDe)(d.momentos.find((x)=>x.momento === momento)?.actividades ?? null).map((l)=>parrafo(l));
    if (momento === "inicio" && d.proposito) {
        hijos.push(new _docx.Paragraph({
            children: [
                ...texto(_sesiondocumentoconstants.DOCUMENTO_SESION.momentos.etiquetaProposito, true),
                ...texto(d.proposito)
            ]
        }));
    }
    if (momento === "desarrollo" && d.mapaVisual.length > 0) {
        const ancho = Math.round(ANCHO_PAGINA * _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.anchos[1] / 100) - 180;
        const columnas = d.mapaVisual.length;
        hijos.push(separador(), tabla(Array(columnas).fill(100 / columnas), [
            d.mapaVisual.map((c)=>[
                    centrado(c.concepto, true),
                    centrado(c.definicion)
                ])
        ], {
            titulo: `${_sesiondocumentoconstants.DOCUMENTO_SESION.momentos.mapaVisual}${d.mapaVisualTitulo || _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.mapaVisualTitulo}`,
            ancho
        }), // Word exige que la celda termine en un párrafo
        new _docx.Paragraph({}));
    }
    return hijos;
}
function firmas(d) {
    const nombres = [
        d.docente,
        d.coordinador ?? ""
    ];
    const mitad = ANCHO_PAGINA / 2;
    return new _docx.Table({
        width: {
            size: ANCHO_PAGINA,
            type: _docx.WidthType.DXA
        },
        columnWidths: [
            mitad,
            mitad
        ],
        layout: _docx.TableLayoutType.FIXED,
        // La tabla solo reparte las dos firmas: no debe verse ningún borde
        borders: _docx.TableBorders.NONE,
        rows: [
            new _docx.TableRow({
                cantSplit: true,
                children: _sesiondocumentoconstants.DOCUMENTO_SESION.firmas.roles.map((rol, i)=>new _docx.TableCell({
                        width: {
                            size: mitad,
                            type: _docx.WidthType.DXA
                        },
                        borders: SIN_BORDES,
                        children: [
                            // Espacio para firmar sobre la línea
                            ...Array.from({
                                length: LINEAS_PARA_FIRMAR
                            }, ()=>new _docx.Paragraph({})),
                            centrado(_sesiondocumentoconstants.DOCUMENTO_SESION.firmas.linea),
                            ...nombres[i] ? [
                                centrado(nombres[i])
                            ] : [],
                            centrado(rol, true)
                        ]
                    }))
            })
        ]
    });
}
/** Indicador de la lista de cotejo: el criterio y, debajo, su descripción. */ const indicador = (criterio, descripcion)=>[
        centrado(criterio, true),
        ...descripcion ? [
            centrado(descripcion, false, _sesiondocumentoconstants.DOCUMENTO_SESION.colores.detalle)
        ] : []
    ];
function anexos(d) {
    const L = _sesiondocumentoconstants.DOCUMENTO_SESION.listaCotejo;
    return d.listasCotejo.flatMap((lista, n)=>[
            new _docx.Paragraph({
                pageBreakBefore: true
            }),
            tabla(L.anchos, pares((0, _sesiondocumentoutil.filasListaCotejo)(d, lista.seccion)), {
                titulo: `${L.anexo} ${n + 1}: ${L.titulo}`,
                etiquetas: [
                    0,
                    2
                ]
            }),
            ...d.finalidad ? [
                separador(),
                tabla([
                    L.anchos[0],
                    100 - L.anchos[0]
                ], [
                    [
                        [
                            parrafo(L.filas.finalidad, true)
                        ],
                        (0, _sesiondocumentoutil.lineasDe)(d.finalidad).map((l)=>parrafo(l))
                    ]
                ], {
                    etiquetas: [
                        0
                    ]
                })
            ] : [],
            new _docx.Paragraph({
                children: texto(L.instrucciones),
                spacing: {
                    before: 60,
                    after: 60
                }
            }),
            tabla((0, _sesiondocumentoutil.anchosListaCotejo)(d.criterios.length), lista.estudiantes.map((nombre, i)=>[
                    [
                        centrado(String(i + 1))
                    ],
                    [
                        parrafo(nombre)
                    ],
                    ...d.criterios.map(()=>[
                            new _docx.Paragraph({})
                        ])
                ]), {
                columnas: [
                    ...L.columnas,
                    ...d.criterios.map((c, i)=>indicador(c, d.criteriosDescripcion[i] ?? ""))
                ]
            })
        ]);
}
async function generarSesionDocx(d) {
    const hijos = [];
    if (d.borrador) hijos.push(parrafo(_sesiondocumentoconstants.DOCUMENTO_SESION.borrador, true));
    if (d.lema) hijos.push(centrado(`"${d.lema}"`, true));
    hijos.push(new _docx.Paragraph({
        alignment: _docx.AlignmentType.CENTER,
        children: [
            new _docx.TextRun({
                text: d.institucion,
                bold: true,
                underline: {},
                font: FUENTE,
                size: TAMANO,
                color: _sesiondocumentoconstants.DOCUMENTO_SESION.colores.institucion
            })
        ]
    }), centrado(`"${_sesiondocumentoconstants.DOCUMENTO_SESION.encabezado} ${(0, _sesiondocumentoutil.numeroSesion)(d.numero)}"`, true), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.datosInformativos.anchos, pares((0, _sesiondocumentoutil.filasInformativas)(d)), {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.datosInformativos.titulo,
        etiquetas: [
            0,
            2
        ]
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.tituloSesion.anchos, [
        [
            [
                parrafo(_sesiondocumentoconstants.DOCUMENTO_SESION.tituloSesion.titulo, true)
            ],
            [
                parrafo(d.titulo)
            ]
        ]
    ], {
        etiquetas: [
            0
        ]
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.propositos.anchos, d.competencias.map((c)=>[
            [
                parrafo(c.competenciaTexto)
            ],
            vinetas(c.capacidades),
            vinetas(c.desempenos.map((x)=>x.texto)),
            [
                parrafo(c.campoTematico ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio)
            ]
        ]), {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.propositos.titulo,
        columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.propositos.columnas
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.enfoques.anchos, d.enfoques.map((e)=>[
            [
                parrafo(e.enfoque)
            ],
            vinetas(e.valores),
            vinetas(e.acciones)
        ]), {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.enfoques.titulo,
        columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.enfoques.columnas
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.transversales.anchos, d.transversales.map((t)=>[
            [
                parrafo(t.competencia)
            ],
            vinetas(t.capacidades),
            [
                parrafo(t.actividad ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio)
            ]
        ]), {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.transversales.titulo,
        columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.transversales.columnas
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.momentos.anchos, _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.orden.map((m)=>[
            [
                parrafo(_sesiondocumentoconstants.DOCUMENTO_SESION.momentos.nombres[m], true)
            ],
            actividades(d, m),
            [
                centrado(`${d.momentos.find((x)=>x.momento === m)?.minutos ?? 0} min`)
            ]
        ]), {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.titulo,
        columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.momentos.columnas
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.evaluacion.anchos, [
        [
            vinetas(d.criterios),
            vinetas((0, _sesiondocumentoutil.lineasDe)(d.evidencia)),
            (0, _sesiondocumentoutil.lineasDe)(d.producto).map((l)=>parrafo(l)),
            [
                parrafo(d.instrumento ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio)
            ]
        ]
    ], {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.evaluacion.titulo,
        columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.evaluacion.columnas
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.acuerdos.anchos, [
        [
            vinetas(d.acuerdos)
        ]
    ], {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.acuerdos.titulo
    }), separador(), tabla(_sesiondocumentoconstants.DOCUMENTO_SESION.materiales.anchos, [
        [
            vinetas(d.materiales.recursos),
            vinetas(d.materiales.comunidad)
        ]
    ], {
        titulo: _sesiondocumentoconstants.DOCUMENTO_SESION.materiales.titulo,
        columnas: _sesiondocumentoconstants.DOCUMENTO_SESION.materiales.columnas
    }), new _docx.Paragraph({
        spacing: {
            before: 600
        }
    }), firmas(d), ...anexos(d));
    const documento = new _docx.Document({
        styles: {
            default: {
                document: {
                    run: {
                        font: FUENTE,
                        size: TAMANO
                    }
                }
            }
        },
        sections: [
            {
                properties: {
                    page: {
                        margin: {
                            top: MARGEN,
                            bottom: MARGEN,
                            left: MARGEN,
                            right: MARGEN
                        }
                    }
                },
                children: hijos
            }
        ]
    });
    return await _docx.Packer.toBuffer(documento);
}

//# sourceMappingURL=sesion-docx.util.js.map