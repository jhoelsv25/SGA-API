/**
 * Estructura del documento de la sesión de aprendizaje (RF-024 V3, HU4): títulos, tablas,
 * columnas, anchos (en % del ancho útil) y orden. La usan el Word (`sesion-docx.util.ts`) y el
 * PDF (`sesion-pdf.util.ts`).
 *
 * El editor de la web dibuja la misma hoja con una copia de esta definición en
 * `SGA-WEB/features/planificacion-sesiones/consts/documento-sesion.ts`: si cambia una, cambie la otra.
 */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get DOCUMENTO_SESION () {
        return DOCUMENTO_SESION;
    },
    get fechaDocumento () {
        return fechaDocumento;
    }
});
const DOCUMENTO_SESION = {
    /** Colores del modelo del colegio (RF-024 V3), en hexadecimal sin «#». */ colores: {
        titulo: "E4F6F9",
        etiqueta: "BDEAF0",
        borde: "595959",
        institucion: "1F4E79",
        detalle: "595959"
    },
    borrador: "BORRADOR",
    vacio: "—",
    encabezado: "SESIÓN DE APRENDIZAJE N° -",
    datosInformativos: {
        titulo: "I. DATOS INFORMATIVOS:",
        anchos: [
            20,
            31,
            20,
            29
        ],
        filas: {
            docente: "Docente:",
            area: "Área:",
            coordinador: "Coordinador(a):",
            bimestre: "Bimestre/Unidad:",
            nivelGrado: "Nivel/Grado:",
            fecha: "Fecha:",
            secciones: "Sección (es):",
            duracion: "Duración:"
        }
    },
    tituloSesion: {
        titulo: "II. TÍTULO DE LA SESIÓN DE APRENDIZAJE:",
        anchos: [
            35,
            65
        ]
    },
    propositos: {
        titulo: "III. PROPÓSITO DE APRENDIZAJE:",
        anchos: [
            20,
            23,
            37,
            20
        ],
        columnas: [
            "COMPETENCIAS",
            "CAPACIDADES",
            "DESEMPEÑOS PRECISADOS",
            "CAMPOS TEMÁTICOS"
        ]
    },
    enfoques: {
        titulo: "IV. ENFOQUE TRANSVERSAL:",
        anchos: [
            28,
            24,
            48
        ],
        columnas: [
            "ENFOQUES TRANSVERSALES",
            "VALORES",
            "ACTIVIDAD QUE DESARROLLA"
        ]
    },
    transversales: {
        titulo: "V. COMPETENCIA TRANSVERSAL:",
        anchos: [
            32,
            24,
            44
        ],
        columnas: [
            "COMPETENCIA TRANSVERSAL",
            "CAPACIDAD",
            "ACTIVIDAD QUE DESARROLLA"
        ]
    },
    momentos: {
        titulo: "VI. SECUENCIA DIDÁCTICA:",
        anchos: [
            16,
            72,
            12
        ],
        columnas: [
            "MOMENTOS",
            "ACCIONES Y ESTRATEGIAS PEDAGÓGICAS",
            "TIEMPO"
        ],
        orden: [
            "inicio",
            "desarrollo",
            "cierre"
        ],
        nombres: {
            inicio: "INICIO",
            desarrollo: "DESARROLLO",
            cierre: "CIERRE"
        },
        etiquetaProposito: "Propósito: ",
        mapaVisual: "MAPA VISUAL: ",
        mapaVisualTitulo: "Conceptos clave"
    },
    evaluacion: {
        titulo: "VII. EVALUACIÓN DE LOS APRENDIZAJES:",
        anchos: [
            36,
            22,
            24,
            18
        ],
        columnas: [
            "CRITERIOS DE EVALUACIÓN",
            "EVIDENCIAS",
            "PRODUCTO",
            "INSTRUMENTO"
        ]
    },
    acuerdos: {
        titulo: "VIII. ACUERDOS DE CONVIVENCIA:",
        anchos: [
            100
        ]
    },
    materiales: {
        titulo: "IX. MATERIALES Y RECURSOS EDUCATIVOS:",
        anchos: [
            50,
            50
        ],
        columnas: [
            "MATERIALES EDUCATIVOS Y/O RECURSOS EDUCATIVOS DEL MINEDU",
            "ESPACIOS DE INTERACCIÓN CON SABIOS, FAMILIAS Y COMUNIDAD"
        ]
    },
    firmas: {
        linea: "__________________________",
        roles: [
            "Docente de Aula",
            "Coordinador(a)"
        ]
    },
    listaCotejo: {
        titulo: "INSTRUMENTO DE EVALUACIÓN — LISTA DE COTEJO",
        anexo: "ANEXO",
        anchos: [
            18,
            37,
            20,
            25
        ],
        filas: {
            institucion: "Institución Educativa:",
            area: "Área:",
            docente: "Docente:",
            nivelGrado: "Nivel y grado:",
            fecha: "Fecha:",
            numero: "Sesión N°:",
            seccion: "Sección:",
            producto: "Producto/Evidencia a evaluar:",
            finalidad: "Finalidad:"
        },
        instrucciones: "Instrucciones: Marque con una X si el estudiante cumple el indicador (SÍ) o no lo cumple (NO). La lista de cotejo solo constata presencia o ausencia, sin puntos intermedios.",
        columnas: [
            "N°",
            "Apellidos y Nombres"
        ],
        anchoNumero: 5,
        anchoNombre: 31
    }
};
const fechaDocumento = (iso)=>iso.slice(0, 10).split("-").reverse().join("/");

//# sourceMappingURL=sesion-documento.constants.js.map