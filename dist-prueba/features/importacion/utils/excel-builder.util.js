"use strict";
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
    get construirExcelCredenciales () {
        return construirExcelCredenciales;
    },
    get generarPlantillaExcel () {
        return generarPlantillaExcel;
    }
});
const _exceljs = require("exceljs");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _constants = require("../constants");
const FILAS_CON_AYUDAS = 500;
function letraColumna(indice) {
    let n = indice;
    let letra = "";
    while(n > 0){
        const resto = (n - 1) % 26;
        letra = String.fromCharCode(65 + resto) + letra;
        n = Math.floor((n - 1) / 26);
    }
    return letra;
}
async function generarPlantillaExcel(tipo, /** Listas que se administran en las tablas del sistema (RF-026). */ propias = {}) {
    const valoresDeLista = (nombre)=>propias[nombre] ?? _constants.LISTAS_PLANTILLA[nombre];
    const { titulo, campos } = _constants.PLANTILLAS[tipo];
    const workbook = new _exceljs.Workbook();
    workbook.creator = "SGA Colegio";
    workbook.created = new Date();
    // La hoja de datos va primero: es la que lee el sistema al importar
    const datos = workbook.addWorksheet("Datos");
    const instrucciones = workbook.addWorksheet("Instrucciones");
    const listas = workbook.addWorksheet("Listas");
    // --- Listas ---
    const nombresListas = Object.keys(_constants.LISTAS_PLANTILLA);
    const rangoLista = new Map();
    nombresListas.forEach((nombre, i)=>{
        const col = letraColumna(i + 1);
        const valores = valoresDeLista(nombre);
        listas.getCell(`${col}1`).value = nombre;
        listas.getCell(`${col}1`).font = {
            bold: true
        };
        valores.forEach((v, j)=>{
            listas.getCell(`${col}${j + 2}`).value = v;
        });
        listas.getColumn(i + 1).width = 22;
        rangoLista.set(nombre, `=Listas!$${col}$2:$${col}$${valores.length + 1}`);
    });
    // --- Datos ---
    datos.columns = campos.map((c)=>({
            header: c.requerido ? `${c.header} *` : c.header,
            key: c.key,
            width: Math.max(c.ancho, c.header.length + 4)
        }));
    const encabezado = datos.getRow(1);
    encabezado.font = {
        bold: true,
        color: {
            argb: "FFFFFFFF"
        }
    };
    encabezado.alignment = {
        vertical: "middle",
        horizontal: "center",
        wrapText: true
    };
    encabezado.height = 30;
    campos.forEach((c, i)=>{
        encabezado.getCell(i + 1).fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: c.requerido ? _reporteexcelbuilder.COLOR_OBLIGATORIO : _reporteexcelbuilder.COLOR_OPCIONAL
            }
        };
    });
    datos.views = [
        {
            state: "frozen",
            ySplit: 1
        }
    ];
    campos.forEach((c, i)=>{
        const columna = datos.getColumn(i + 1);
        // Fechas con formato de fecha; el resto como texto para no perder ceros iniciales (DNI, celular)
        columna.numFmt = c.tipo === "fecha" ? "dd/mm/yyyy" : "@";
        const letra = letraColumna(i + 1);
        for(let fila = 2; fila <= FILAS_CON_AYUDAS + 1; fila++){
            const celda = datos.getCell(`${letra}${fila}`);
            if (c.tipo === "lista" && c.lista) {
                celda.dataValidation = {
                    type: "list",
                    allowBlank: !c.requerido,
                    formulae: [
                        rangoLista.get(c.lista) ?? ""
                    ],
                    showErrorMessage: true,
                    errorStyle: "stop",
                    errorTitle: "Valor no permitido",
                    error: "Elija un valor de la lista desplegable."
                };
            } else if (c.tipo === "fecha") {
                celda.dataValidation = {
                    type: "date",
                    operator: "greaterThan",
                    allowBlank: !c.requerido,
                    formulae: [
                        new Date(Date.UTC(1900, 0, 1))
                    ],
                    showErrorMessage: true,
                    errorStyle: "stop",
                    errorTitle: "Fecha no válida",
                    error: "Escriba una fecha válida, por ejemplo 15/05/1990."
                };
            }
        }
    });
    // --- Instrucciones ---
    instrucciones.columns = [
        {
            key: "columna",
            width: 32
        },
        {
            key: "obligatorio",
            width: 14
        },
        {
            key: "ayuda",
            width: 58
        },
        {
            key: "ejemplo",
            width: 28
        }
    ];
    instrucciones.mergeCells("A1:D1");
    instrucciones.getCell("A1").value = `Plantilla de ${titulo} — SGA Colegio`;
    instrucciones.getCell("A1").font = {
        bold: true,
        size: 14
    };
    const notas = [
        "1. Escriba los datos en la hoja «Datos», una persona por fila, desde la fila 2.",
        "2. Las columnas con * son obligatorias. Las demás pueden quedar vacías.",
        "3. No cambie, mueva ni borre los encabezados de la hoja «Datos».",
        "4. Donde hay una flecha, elija el valor de la lista desplegable.",
        "5. Las fechas se escriben como día/mes/año (por ejemplo 15/05/1990).",
        `6. Máximo ${_constants.IMPORTACION_MAX_FILAS} filas por archivo. Si hay más, divídalo en varios archivos.`,
        "7. Antes de guardar en el sistema verá una vista previa; solo se importan las filas válidas."
    ];
    notas.forEach((texto, i)=>{
        instrucciones.mergeCells(`A${i + 2}:D${i + 2}`);
        instrucciones.getCell(`A${i + 2}`).value = texto;
    });
    const filaTabla = notas.length + 3;
    const cabecera = instrucciones.getRow(filaTabla);
    [
        "Columna",
        "Obligatorio",
        "Qué escribir",
        "Ejemplo"
    ].forEach((t, i)=>{
        const celda = cabecera.getCell(i + 1);
        celda.value = t;
        celda.font = {
            bold: true,
            color: {
                argb: "FFFFFFFF"
            }
        };
        celda.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: _reporteexcelbuilder.COLOR_OBLIGATORIO
            }
        };
    });
    campos.forEach((c, i)=>{
        const fila = instrucciones.getRow(filaTabla + 1 + i);
        fila.getCell(1).value = c.header;
        fila.getCell(2).value = c.requerido ? "Sí" : "No";
        const opciones = c.lista ? `Valores: ${valoresDeLista(c.lista).join(", ")}. ` : "";
        fila.getCell(3).value = `${opciones}${c.ayuda}`.trim() || "Texto libre.";
        fila.getCell(3).alignment = {
            wrapText: true,
            vertical: "top"
        };
        fila.getCell(4).value = c.ejemplo || "—";
    });
    const buffer = await workbook.xlsx.writeBuffer();
    return Buffer.from(buffer);
}
async function construirExcelCredenciales(credenciales, contexto) {
    return (0, _reporteexcelbuilder.generarReporteExcel)({
        titulo: "Credenciales emitidas",
        modulo: "credenciales",
        columnas: [
            {
                header: "Apellidos y nombres",
                key: "nombreCompleto",
                ancho: 34,
                requerido: true
            },
            {
                header: "Número de documento",
                key: "numeroDocumento",
                ancho: 20
            },
            {
                header: "Rol",
                key: "tipoRol",
                ancho: 16
            },
            {
                header: "Usuario de acceso",
                key: "nombreUsuario",
                ancho: 22
            },
            {
                header: "Contraseña temporal",
                key: "tempPassword",
                ancho: 22
            },
            {
                header: "Código de credencial",
                key: "codigoCredencial",
                ancho: 22
            },
            {
                header: "PIN de marcación",
                key: "pin",
                ancho: 16
            }
        ],
        filas: credenciales.map((c)=>({
                nombreCompleto: c.nombreCompleto,
                numeroDocumento: c.numeroDocumento,
                tipoRol: c.tipoRol,
                nombreUsuario: c.nombreUsuario,
                tempPassword: c.tempPassword,
                codigoCredencial: c.codigoCredencial,
                pin: c.pin
            })),
        ...contexto
    });
}

//# sourceMappingURL=excel-builder.util.js.map